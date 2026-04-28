import express from "express";
import { bookControllerStore, bookDeleteController, bookListController, bookUpdateController } from "../controllers/book.controller.js";

const router = express.Router()
// localhost:5000/book/bookAdd
router.post("/addBook" ,bookControllerStore);
router.get("/addLists" , bookListController )
router.delete("/deleteBook/:id" , bookDeleteController )
router.put("/updateBook/:id" , bookUpdateController )

export default router;