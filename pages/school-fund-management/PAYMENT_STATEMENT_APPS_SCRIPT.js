/**
 * Google Apps Script writer for payment-verify.html.
 *
 * Each upload is converted into structured rows in separate Credit and Debit
 * sheets. A normalized UTR/reference is the primary duplicate key. When a
 * statement has no reference column, a deterministic key is built from the
 * transaction details instead. Existing keys are checked in both sheets.
 */
var CREDIT_SHEET_NAME = 'Credit';
var DEBIT_SHEET_NAME = 'Debit';
var TRANSACTION_HEADERS = ['Transaction Date', 'Value Date', 'Description', 'Reference / UTR', 'Debit', 'Credit', 'Balance', 'Account Holder Name', 'School', 'Source File', 'Uploaded At', 'Uploaded By', 'Transaction Key'];
var PREVIOUS_TRANSACTION_HEADERS = ['Transaction Date', 'Value Date', 'Description', 'Reference / UTR', 'Debit', 'Credit', 'Balance', 'School', 'Source File', 'Uploaded At', 'Uploaded By', 'Transaction Key'];

function doPost(event) {
  try {
    var payload = JSON.parse((event && event.postData && event.postData.contents) || '{}');
    if (!payload.statement) return jsonResponse({ ok: false, error: 'Statement content is required.' });

    var csvRows = parseCsv(String(payload.statement));
    if (csvRows.length < 2) return jsonResponse({ ok: false, error: 'The uploaded statement has no transaction rows.' });

    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var columns = mapColumns(csvRows[0]);
    var creditSheet = getOrCreateTransactionSheet(spreadsheet, CREDIT_SHEET_NAME);
    var debitSheet = getOrCreateTransactionSheet(spreadsheet, DEBIT_SHEET_NAME);
    var keySet = {};
    readExistingKeys(creditSheet).concat(readExistingKeys(debitSheet)).forEach(function (key) { keySet[key] = true; });

    var uploadedAt = new Date();
    var addedCredit = [], addedDebit = [], duplicateCount = 0, invalidCount = 0;
    csvRows.slice(1).forEach(function (sourceRow) {
      if (!sourceRow.some(function (cellValue) { return String(cellValue || '').trim(); })) return;
      var transaction = normalizeTransaction(sourceRow, columns, payload, uploadedAt);
      if (!transaction) { invalidCount += 1; return; }
      if (keySet[transaction.key]) { duplicateCount += 1; return; }
      keySet[transaction.key] = true;
      if (transaction.type === 'credit') addedCredit.push(transaction.values);
      else addedDebit.push(transaction.values);
    });

    appendRows(creditSheet, addedCredit);
    appendRows(debitSheet, addedDebit);
    return jsonResponse({ ok: true, added: addedCredit.length + addedDebit.length, addedCredit: addedCredit.length, addedDebit: addedDebit.length, duplicatesSkipped: duplicateCount, invalidRowsSkipped: invalidCount, message: 'Statement processed successfully.' });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error && error.message || error) });
  }
}

function getOrCreateTransactionSheet(spreadsheet, sheetName) {
  var sheet = spreadsheet.getSheetByName(sheetName) || spreadsheet.insertSheet(sheetName);
  var currentHeaders = sheet.getLastColumn() > 0 ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
  var valid = TRANSACTION_HEADERS.every(function (header, index) { return String(currentHeaders[index] || '').trim() === header; });
  var previousLayout = PREVIOUS_TRANSACTION_HEADERS.every(function (header, index) { return String(currentHeaders[index] || '').trim() === header; });
  if (!valid && previousLayout) {
    sheet.insertColumnAfter(7);
    sheet.getRange(1, 8).setValue('Account Holder Name');
    currentHeaders = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    valid = true;
  }
  if (!valid) {
    if (sheet.getLastRow() > 0 || sheet.getLastColumn() > 0) {
      var legacyName = sheetName + ' Legacy ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss');
      sheet.setName(legacyName);
      sheet = spreadsheet.insertSheet(sheetName);
    }
    sheet.getRange(1, 1, 1, TRANSACTION_HEADERS.length).setValues([TRANSACTION_HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, TRANSACTION_HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function readExistingKeys(sheet) {
  if (sheet.getLastRow() < 2) return [];
  var keyColumn = TRANSACTION_HEADERS.indexOf('Transaction Key') + 1;
  return sheet.getRange(2, keyColumn, sheet.getLastRow() - 1, 1).getValues().map(function (row) { return normalizeKey(row[0]); }).filter(Boolean);
}

function appendRows(sheet, rows) {
  if (rows.length) sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, TRANSACTION_HEADERS.length).setValues(rows);
}

function normalizeTransaction(row, columns, payload, uploadedAt) {
  var transactionDate = cell(row, columns.transactionDate);
  var valueDate = cell(row, columns.valueDate);
  var description = cell(row, columns.description);
  var reference = cell(row, columns.reference);
  var accountHolderName = cell(row, columns.accountHolderName);
  var debit = numberValue(cell(row, columns.debit));
  var credit = numberValue(cell(row, columns.credit));
  var amount = numberValue(cell(row, columns.amount));
  var balance = cell(row, columns.balance);
  var typeValue = cell(row, columns.type).toLowerCase();

  if (!debit && !credit && amount) {
    if (typeValue.indexOf('debit') >= 0 || typeValue === 'dr' || typeValue === 'withdrawal') debit = amount;
    else credit = amount;
  }
  if (!debit && !credit) return null;

  var type = debit ? 'debit' : 'credit';
  var keyParts = [reference, transactionDate || valueDate, description, debit, credit, balance];
  var key = normalizeKey(reference) ? 'REF|' + normalizeKey(reference) : 'ROW|' + keyParts.map(normalizeKey).join('|');
  return {
    type: type,
    key: key,
    values: [transactionDate, valueDate, description, reference, debit || '', credit || '', balance, accountHolderName, String(payload.school || ''), String(payload.fileName || 'uploaded-statement.csv'), uploadedAt, String(payload.admin || ''), key]
  };
}

function mapColumns(headers) {
  var normalized = headers.map(normalizeKey);
  return {
    transactionDate: findColumn(normalized, ['TRANSACTIONDATE', 'DATE', 'TXNDATE', 'POSTINGDATE']),
    valueDate: findColumn(normalized, ['VALUEDATE', 'VALUEDT']),
    description: findColumn(normalized, ['DESCRIPTION', 'NARRATION', 'PARTICULARS', 'DETAILS']),
    reference: findColumn(normalized, ['UTR', 'UTRNUMBER', 'REFERENCENUMBER', 'REFERENCENO', 'TRANSACTIONID', 'TRANSACTIONREFERENCE', 'CHEQUENUMBER']),
    debit: findColumn(normalized, ['DEBIT', 'WITHDRAWAL', 'DEBITAMOUNT', 'WITHDRAWALAMOUNT']),
    credit: findColumn(normalized, ['CREDIT', 'DEPOSIT', 'CREDITAMOUNT', 'DEPOSITAMOUNT']),
    amount: findColumn(normalized, ['AMOUNT', 'TRANSACTIONAMOUNT']),
    balance: findColumn(normalized, ['BALANCE', 'CLOSINGBALANCE', 'RUNNINGBALANCE']),
    accountHolderName: findColumn(normalized, ['ACCOUNTHOLDERNAME', 'ACCOUNTHOLDER', 'ACCOUNTNAME', 'CUSTOMERNAME', 'NAME']),
    type: findColumn(normalized, ['TYPE', 'TRANSACTIONTYPE', 'DRCR', 'DEBITCREDIT'])
  };
}

function findColumn(headers, aliases) {
  for (var i = 0; i < aliases.length; i += 1) {
    var exact = headers.indexOf(aliases[i]);
    if (exact >= 0) return exact;
  }
  for (var j = 0; j < headers.length; j += 1) {
    for (var k = 0; k < aliases.length; k += 1) {
      if (headers[j].indexOf(aliases[k]) >= 0 || aliases[k].indexOf(headers[j]) >= 0) return j;
    }
  }
  return -1;
}

function cell(row, index) { return index >= 0 ? String(row[index] || '').trim() : ''; }

function numberValue(value) {
  var cleaned = String(value || '').replace(/[^0-9.-]/g, '');
  if (!cleaned || cleaned === '-' || cleaned === '.') return 0;
  var parsed = Number(cleaned);
  return isFinite(parsed) ? Math.abs(parsed) : 0;
}

function normalizeKey(value) { return String(value || '').trim().toUpperCase().replace(/\s+/g, ' ').replace(/[^A-Z0-9 .:/_-]/g, ''); }

function parseCsv(text) {
  var rows = [], row = [], value = '', quoted = false;
  for (var i = 0; i < text.length; i += 1) {
    var character = text[i], next = text[i + 1];
    if (character === '"') {
      if (quoted && next === '"') { value += '"'; i += 1; } else quoted = !quoted;
    } else if (character === ',' && !quoted) { row.push(value); value = ''; }
    else if ((character === '\n' || character === '\r') && !quoted) {
      if (character === '\r' && next === '\n') i += 1;
      row.push(value);
      if (row.some(function (cellValue) { return String(cellValue).trim(); })) rows.push(row);
      row = []; value = '';
    } else value += character;
  }
  row.push(value);
  if (row.some(function (cellValue) { return String(cellValue).trim(); })) rows.push(row);
  return rows;
}

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
