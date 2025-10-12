const fs = require('fs');

const API_URL = 'https://api.coinbase.com/v2/prices/BTC-USD/spot';
const OUTPUT_FILE = 'bitcoin-price-data.json';
const INTERVAL = 15 * 1000; // 15 seconds
const DURATION = 5 * 60 * 1000; // 5 minutes

const data = [];

const fetchData = async () => {
  try {
    const { default: fetch } = await import('node-fetch');
    const response = await fetch(API_URL);
    const json = await response.json();
    const price = json.data.amount;
    const timestamp = new Date().toISOString();
    data.push({ timestamp, price });
    console.log(`Fetched price: ${price} at ${timestamp}`);
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};

const intervalId = setInterval(fetchData, INTERVAL);

setTimeout(() => {
  clearInterval(intervalId);
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(data, null, 2));
  console.log(`Data saved to ${OUTPUT_FILE}`);
}, DURATION);

fetchData();
