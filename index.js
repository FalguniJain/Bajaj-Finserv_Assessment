const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// REPLACE THESE WITH YOUR ACTUAL DETAILS:
const USER_ID ='john_doe_17091999';
const EMAIL = 'john@xyz.com'; 
const ROLL_NUMBER = 'ABCD123'; 


// Helper functions
const isEven = (num) => parseInt(num) % 2 === 0;
const isOdd = (num) => parseInt(num) % 2 !== 0;
const isNumber = (str) => !isNaN(str) && !isNaN(parseFloat(str));
const isAlphabet = (char) => /^[a-zA-Z]+$/.test(char);
const isSpecialChar = (char) => !isNumber(char) && !isAlphabet(char);

// Process data function
const processData = (data) => {
  const evenNumbers = [];
  const oddNumbers = [];
  const alphabets = [];
  const specialCharacters = [];
  let sum = 0;
  const alphaChars = [];

  data.forEach(item => {
    if (isNumber(item)) {
      const num = parseInt(item);
      sum += num;
      
      if (isEven(item)) {
        evenNumbers.push(item.toString());
      } else {
        oddNumbers.push(item.toString());
      }
    } else if (isAlphabet(item)) {
      alphabets.push(item.toUpperCase());
      // Add each character individually for concatenation
      for (let char of item) {
        alphaChars.push(char);
      }
    } else if (isSpecialChar(item)) {
      specialCharacters.push(item);
    }
  });

  // Create concatenated string in reverse order with alternating caps
  let concatString = '';
  for (let i = alphaChars.length - 1; i >= 0; i--) {
    const char = alphaChars[i];
    if ((alphaChars.length - 1 - i) % 2 === 0) {
      concatString += char.toUpperCase();
    } else {
      concatString += char.toLowerCase();
    }
  }

  return {
    even_numbers: evenNumbers,
    odd_numbers: oddNumbers,
    alphabets: alphabets,
    special_characters: specialCharacters,
    sum: sum.toString(),
    concat_string: concatString
  };
};

// POST endpoint
app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;

    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid input. 'data' must be an array."
      });
    }

    const processedData = processData(data);

    res.status(200).json({
      is_success: true,
      user_id: USER_ID,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      ...processedData
    });
  } catch (error) {
    res.status(500).json({
      is_success: false,
      error: "Internal server error"
    });
  }
});

// GET endpoint for testing
app.get('/bfhl', (req, res) => {
  res.status(200).json({
    operation_code: 1
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
