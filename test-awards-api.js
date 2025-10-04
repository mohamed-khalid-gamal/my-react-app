// Test the awards API endpoint directly
const axios = require('axios');

async function testAwardsAPI() {
  try {
    console.log('🔄 Testing awards API endpoint...');
    const response = await axios.get('https://elzahygroupback.premiumasp.net/api/Awards?isPublished=true');
    
    console.log('✅ API Response received');
    console.log('Status:', response.status);
    console.log('Headers:', response.headers);
    console.log('Data:', JSON.stringify(response.data, null, 2));
    
    // Check if it's wrapped in ApiResponse format
    if (response.data && response.data.ok !== undefined) {
      console.log('📦 Wrapped response format detected');
      console.log('OK:', response.data.ok);
      console.log('Data:', response.data.data);
      console.log('Error:', response.data.error);
    } else {
      console.log('📄 Direct response format');
    }
    
  } catch (error) {
    console.error('❌ API call failed:');
    console.error('Status:', error.response?.status);
    console.error('Status Text:', error.response?.statusText);
    console.error('Data:', error.response?.data);
    console.error('Message:', error.message);
  }
}

testAwardsAPI();
