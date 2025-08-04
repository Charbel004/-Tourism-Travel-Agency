const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // Parse JSON bodies



//DB CONFIGS
//----------


// MYSQL CONFIG
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // Replace with your MySQL username
  password: "admin", // Replace with your MySQL password
  database: "travel_agency", // Replace with your database name
});

// CONNECTION TO MYSQL DB
db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err.stack);
    return;
  }
  console.log("Connected to MySQL database.");
});



//ENDPOINTS
//---------


//FETCHERS

//API ENDPOINT FETCH PRODUCTS
app.get('/products', (req, res) => {
  const sql = `
  SELECT * FROM Product
  `;

  db.query(sql,  (err, results) => {
    if(err){
      console.log(err);
      return res.status(500).json({message: 'Error in fetching products!'})
    }
    return res.json({message: 'Fetching Products Sucessful', results})
  })
})

//API ENDPOINT FETCH PACKAGES
app.get('/packages', (req, res) => {
  const sql = `
  SELECT * FROM packages 
  `;

  db.query(sql, (err, results) => {
    if(err){
      console.log(err);
      return res.status(500).json({message: 'Error in fetching products!'})
    }
    return res.json({message: 'Fetching Packages Sucessful', results})
  })
})

// API ENDPOINT FOR LOGGING IN
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const sql = `SELECT * FROM user WHERE Username = ? AND Pass = ?`;

  db.query(sql, [username, password], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
    
    if (results.length === 0) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    // Password Case Sensitive
    // if( password !== results[0].Pass){
    //   return res.status(401).json({ message: 'Wrong Credentials!' });
    // }

    //Successful login, return user info 
    res.json({ message: 'Login successful', user: results[0] });
  });
});

//API ENDPOINT FOR FETCHING REVIEWS
app.get('/reviews/:packageId', (req, res) => {
  const packageID = req.params.packageId;
  const sql = `
    SELECT Book_id, User_id, Review_rating, Review_description, Username, Book_date FROM booking b
      LEFT JOIN packages p
        ON b.Package_id_booking = p.Package_id
      LEFT JOIN user u
        ON u.User_id = b.User_id_booking
      WHERE p.Package_id = ? AND b.Review_rating > 0
  `

  db.query(sql, [packageID], (err, result) => {
    if(err){
      return res.status(500).json({ error: 'Database query failed' });
    }
    res.json({message: 'Fetched reviews successfully!', result});
  })
})

// API ENDPOINT FOR FETCHING PAYMENTS PER USER
app.get('/payments/:id', (req, res) => {
  const userId = req.params.id;
// Table order is written as \`order\` since order is a term used in SQL
  const sql1 = `
      SELECT
        Book_id, Package_destination, Package_persons, Package_price, Book_date, Is_reviewed
      FROM
        booking b
      LEFT JOIN packages pkg
        ON b.Package_id_booking = pkg.Package_id  
      WHERE b.User_id_booking = ?
  `;

  const sql2 = `
    SELECT
      Order_id, Product_name, quantity, Product_price, Order_date
    FROM
      \`order\` o
    LEFT JOIN order_details od
      ON od.Order_id_orderDetails = o.Order_id
    LEFT JOIN product p
      ON p.Product_id = od.Product_id_orderDetails
    WHERE User_id_order = ?
  `; 

  // Execute the 1st query
  db.query(sql1, [userId], (err1, results1) => {
      if (err1) {

          console.error('Error executing 1 query:', err1);
          return res.status(500).json({ error: 'Database query failed' });
      }
    // Execute the 2nd query
    db.query(sql2, [userId], (err2, results2) => {
      if (err2) {

          console.error('Error executing 2 query:', err2);
          return res.status(500).json({ error: 'Database query failed' });
      }

      // Send the results as JSON
      res.json({message: 'Query Executed!', results1, results2});
  });
  });
});


//SETTERS

// API ENDPOINT FOR USER REGISTRATION
app.post('/register', (req, res) => {
  const { username, userFirstName, userNumber, password } = req.body;
  console.log(req.body);
  
  // Validate all required fields
  if (!username || !userFirstName || !userNumber || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // Check if the username already exists
  const checkUserQuery = 'SELECT * FROM user WHERE Username = ?';
  db.query(checkUserQuery, [username], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }

    if (results.length > 0) {
      return res.status(409).json({ message: 'Username already exists' });
    }

    // Insert new user with all required fields
    const insertUserQuery = 'INSERT INTO user (Username, UserFirstName, UserNumber, Pass) VALUES (?, ?, ?, ?)';
    db.query(insertUserQuery, [username, userFirstName, userNumber, password], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Failed to register user' });
      }


    const sql = `SELECT * FROM user WHERE Username = ? AND Pass = ?`;
    db.query(sql, [username, password], (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
    
      if (results.length === 0) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      // Successful login, return user info or token
      res.json({ message: 'Registration successful!', user: results[0] });
    });

    });
  });
});

// API ENDPOINT FOR CHECKOUT FOR PRODUCTS
app.post('/checkout', (req, res) => {
  const { user_id, cart, Card_nbr, Card_holdername, Card_expiryDate, cvv } = req.body;
  console.log('Entered checkout endpoint');
  
  // Validate if all fields are provided
  if (!user_id || !Card_nbr || !Card_holdername || !Card_expiryDate || !cvv || !cart || cart.length === 0) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // Calculate the total order amount from the cart
  const totalAmount = cart.reduce((total, item) => total + (Number(item.Product_price) * Number(item.quantity)), 0);

  // Insert the order into the 'order' table
  const orderQuery = `INSERT INTO \`order\` (User_id_order, Order_date, Order_AMT, Card_nbr, Card_holdername, Card_expiryDate, cvv) 
                      VALUES (?, NOW(), ?, ?, ?, ?, ?)`;
                      
  db.query(orderQuery, 
    [user_id, totalAmount, Card_nbr, Card_holdername, Card_expiryDate, cvv], 
    (err, result) => {
      if (err) {
        console.error('Error inserting order:', err);
        return res.status(500).json({ message: 'Error processing order' });
      }

      const orderId = result.insertId; // Get the generated Order_id

      // Prepare order details data
      const orderDetailsData = cart.map(item => [
        orderId,                   // Foreign key to the 'order' table (Order_id_orderDetails)
        item.Product_id,           // Product_id (sent from the frontend)
        item.quantity,             // Quantity purchased
        item.Product_price         // Price of the product
      ]);

      // Insert the items in the cart into the 'order_details' table, linking them with the Order_id
      const orderDetailsQuery = `INSERT INTO order_details (Order_id_orderDetails, Product_id_orderDetails, quantity, price) 
                                 VALUES ?`;

      db.query(orderDetailsQuery, [orderDetailsData], (err, result) => {
        if (err) {
          console.error('Error inserting order details:', err);
          // Rollback the order insertion if the order details insertion fails
          db.query('DELETE FROM \`order\` WHERE Order_id = ?', [orderId]);
          return res.status(500).json({ message: 'Error saving order details' });
        } else {
          // Send the response with the order details and total amount
          res.status(200).json({
            message: 'Payment Successful!',
            orderId,
            order_AMT: totalAmount
          });
        }
      });
    }
  );
});

// API ENDPOINT FOR PAYMENT
app.post("/payment", (req, res) => {
  const { user_id, Package_id, Card_nbr, Card_holdername, Card_expiryDate, cvv } = req.body;
  
  // Validate if all fields are provided
  if (!user_id || !Package_id || !Card_nbr || !Card_holdername || !Card_expiryDate || !cvv) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = `
    INSERT INTO booking (User_id_booking, Package_id_booking, Book_date , Card_number, CardHolder_name, Expiry_date, Cvv, Is_reviewed, Review_description, Review_rating )
    VALUES (?,?, NOW(), ?, ?, ?, ?, 0, '', NULL)
  `;

  db.query(
    sql,
    [user_id, Package_id, Card_nbr, Card_holdername, Card_expiryDate, cvv],
    (err, result) => {
      if (err) {
        console.log(err);
        
        res.status(500).json({ error: err.message });
      } else {
        res.json({ message: "Package Booked!", result});
      }
    }
  );


});

// API ENDPOINT FOR DELETING A BOOKING
app.delete('/payments/delete', (req, res) => {
  const { Book_id, User_id } = req.body;

  if (!Book_id || !User_id) {
    return res.status(400).json({ message: 'Book_id and User_id are required' });
  }

  const sql = 'DELETE FROM booking WHERE Book_id = ? AND User_id_booking = ?';

  db.query(sql, [Book_id, User_id], (err, result) => {
    if (err) {
      console.error('Error deleting booking:', err);
      return res.status(500).json({ message: 'Error deleting booking' });
    }

    if (result.affectedRows > 0) {
      return res.status(200).json({ message: 'Booking deleted successfully' });
    } else {
      return res.status(404).json({ message: 'Booking not found or user mismatch' });
    }
  });
});

// API endpoint for submitting a review
app.post("/reviews/submit", (req, res) => {
  const { Book_id, User_id, Review_description, Review_rating } = req.body;

  // Validate input
  if (!Book_id || !User_id || !Review_description || !Review_rating) {
    return res.status(400).json({ message: "All fields are required." });
  }

  if (Review_rating < 1 || Review_rating > 5) {
    return res.status(400).json({ message: "Rating must be between 1 and 5." });
  }

  // Check if the booking exists for the given Book_id and User_id
  const checkQuery = `
    SELECT * FROM booking
    WHERE Book_id = ? AND User_id_booking = ?
  `;

  db.execute(checkQuery, [Book_id, User_id], (err, results) => {
    if (err) {
      console.error("Error checking booking:", err);
      return res.status(500).json({ message: "Error checking booking." });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Booking not found." });
    }

    // Update the review fields and set Is_reviewed to 1
    const updateQuery = `
      UPDATE booking
      SET Review_description = ?, Review_rating = ?, Is_reviewed = 1
      WHERE Book_id = ? AND User_id_booking = ?
    `;

    db.execute(updateQuery, [Review_description, Review_rating, Book_id, User_id], (err, result) => {
      if (err) {
        console.error("Error updating review:", err);
        return res.status(500).json({ message: "Error submitting review." });
      }

      // Return success message
      return res.status(200).json({ message: "Review submitted successfully." });
    });
  });
});

// START THE SERVER
app.listen(5000, () => {
  console.log("Server is running on port 5000.");
});

