/**
 * Utility to fetch and parse Google Sheet data as JSON using the Visualization API.
 * 
 * Google Sheet URL format for public sheets:
 * https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/gviz/tq?tqx=out:json
 */

export async function fetchCafeMenu(sheetId) {
  if (!sheetId) {
    throw new Error("Spreadsheet ID is required");
  }

  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch sheet data: ${response.statusText}`);
  }

  const text = await response.text();
  
  // Extract JSON from the JSONP wrapper: google.visualization.Query.setResponse({...});
  const jsonStart = text.indexOf('{');
  const jsonEnd = text.lastIndexOf('}');
  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error("Invalid response format from Google Sheets");
  }

  const jsonString = text.substring(jsonStart, jsonEnd + 1);
  const rawData = JSON.parse(jsonString);

  if (rawData.status === "error") {
    throw new Error(rawData.errors?.[0]?.detailed_message || "Error querying Google Sheet");
  }

  const rows = rawData.table.rows || [];
  
  const menuItems = rows
    .map((row) => {
      if (!row.c) return null;
      
      // Helper to safely extract string from cell
      const getVal = (index) => {
        const cell = row.c[index];
        if (!cell) return "";
        return cell.v !== undefined && cell.v !== null ? String(cell.v).trim() : "";
      };

      const category = getVal(0);
      const name = getVal(1);
      const description = getVal(2);
      const priceVal = getVal(3);
      const imageUrl = getVal(4);
      const popularVal = getVal(5).toLowerCase();
      const availableVal = getVal(6).toLowerCase();

      // Skip header row if Google Sheet didn't auto-detect it
      if (name.toLowerCase() === "tên món" || name.toLowerCase() === "tên" || name.toLowerCase() === "name") {
        return null;
      }

      // If category and name are both empty, skip this row
      if (!category && !name) {
        return null;
      }

      // Format Price
      // If price is a number string like "35000", convert to integer and format or keep it.
      let price = priceVal;
      if (/^\d+$/.test(priceVal)) {
        price = parseInt(priceVal, 10);
      }

      // Parse Popular: mark true if it contains "x", "có", "yes", "true", or is a checked status
      const isPopular = popularVal === "x" || popularVal === "có" || popularVal === "yes" || popularVal === "true";

      // Parse Available: default to true unless explicitly marked as unavailable
      const isAvailable = !(availableVal === "không" || availableVal === "hết" || availableVal === "false" || availableVal === "no");

      return {
        category: category || "Khác",
        name: name || "Chưa đặt tên",
        description: description || "",
        price: price,
        imageUrl: imageUrl || "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3", // fallback coffee image
        isPopular,
        isAvailable,
      };
    })
    .filter(Boolean); // Remove null entries

  return menuItems;
}
