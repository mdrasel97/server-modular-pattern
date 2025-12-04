
import express, { Request, Response } from 'express';
import {Pool} from "pg"
import dotenv from 'dotenv'
import path from "path";
import config from './config';
import initDB, { pool } from './config/db';
import logger from './middleware/logger';
import { userRoutes } from './modules/users/user.route';
import { authRoutes } from './modules/auth/auth.routes';








const app = express();
const port = config.port

// middleware parser 
app.use(express.json());
// app.use(express.urlencoded())



initDB()





// GET route
app.get('/',logger, (req: Request, res: Response) => {
  res.send("Hello Next level developer");
});

// POST route
app.use('/users', userRoutes )


// auth route 
app.use("/auth", authRoutes)


// users get route


// single user 
// app.get('/users/:id', )

// app.put('/users/:id', );

// app.delete('/users/:id', )


// Todos CRUD
app.post('/todos', async (req: Request, res: Response) => {
  const { user_id, title } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO todos(user_id, title) 
       VALUES($1, $2) 
       RETURNING *`,
      [user_id, title]
    );

    return res.status(201).json({
      success: true,
      message: 'Todo created',
      data: result.rows[0],
    });

  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
});


app.use((req, res)=>{
  res.status(404).json({
    success: false,
    message: "route not found",
    path: req.path
  })
})


// Server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
