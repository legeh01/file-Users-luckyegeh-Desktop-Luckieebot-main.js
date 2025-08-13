import axios from 'axios';

console.log('=== Luckieebot Terminal ===\n');

const SHOPIFY_STORE = process.env.SHOPIFY_STORE;
const SHOPIFY_TOKEN = process.env.SHOPIFY_TOKEN;
const SHOPIFY_URL = `https://${SHOPIFY_STORE}.myshopify.com`;

async function uploadProduct(product) {
  const url = `${SHOPIFY_URL}/admin/api/2025-07/products.json`;
  try {
    const res = await axios.post(url, { product }, {
      headers: {
        'X-Shopify-Access-Token': SHOPIFY_TOKEN,
        'Content-Type': 'application/json'
      }
    });
    console.log(`Uploaded: ${res.data.product.title}`);
  } catch (error) {
    console.error('Error uploading product:', error.response?.data || error.message);
  }
}

(async () => {
  const sampleProduct = {
    title: "Test Product",
    body_html: "<strong>Great product!</strong>",
    vendor: "Luckieebot",
    variants: [{ price: "19.99" }],
    images: [{ src: "https://via.placeholder.com/600x600" }]
  };
  await uploadProduct(sampleProduct);
})();

