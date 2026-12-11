/**
 * Blocked Location Database — Local Example Mode
 *
 * All data operations, persistence (localStorage with in-memory fallback),
 * dashboard metrics, and history tracking run locally inside WebAppForm.html
 * with no Google Sheets or parameter-sheet dependencies.
 */

/**
 * Serves the standalone WebAppForm HTML interface.
 * @returns {GoogleAppsScript.HTML.HtmlOutput} Rendered web app output.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('WebAppForm')
    .setTitle('Blocked Location Database (Local)');
}
