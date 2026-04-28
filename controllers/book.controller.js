import Book from "../models/bookModel.js"


// Add book Controllers Function
export const bookControllerStore = async (req, res) => {
    try {
        //   console.log("BODY:", req.body);
        const body = req.body;

        if (!body.name || !body.title || !body.author || !body.price || !body.publishDate) {
            return res.status(400).json({ Message: "All field required", Success: false })
        }


        const bookAdd = await Book.create(body);

        if (bookAdd) {
            return res.status(201).json({
                Message: "Book added successfully",
                Success: true,
                Id: bookAdd?._id,
                data: bookAdd
            });
        }
        console.log("Book add", bookAdd);

    } catch (error) {
        return res.status(500).json({ Message: error.message, Success: false })
    }
}
//  Get book Controller Function
export const bookListController = async (req, res) => {
    try {
        const bookList = await Book.find({})
        return res.status(200).json({
            Message: "Book list fetched successfully",
            Success: true,
            TotalCount: bookList.length,
            bookList: bookList,
        });
    } catch (error) {
        return res.status(400).json({ Message: error.message, Success: false })
    }
}

// Delete Book Controller Function

export const bookDeleteController = async (req, res) => {
    try {

        const { id } = req.params;
        const deleted = await Book.deleteOne({ _id: id });
        console.log("delete successFully");
        if (deleted.deletedCount > 0) {
            return res.json({
                Message: "Book Delete successfully !",
                Success: true,

            });
        }
    } catch (error) {
        return res.status(400).json({ Message: error.message, Success: false })
    }
};


// Updated book function

export const bookUpdateController = async (req, res) => {
    try {
        const { id } = req.params;
        const Updated = await Book.updateOne({ _id: id }, { $set: req.body })

        if (Updated.modifiedCount > 0) {
            return res.status(200).json({
                Message: "Book updated successfully!",
                Success: true,
            });
        }
           return res.status(404).json({
            Message: "Book not found or no changes made",
            Success: false,
        });
    } catch (error) {
        return res.status(400).json({ Message: error.message, Success: false })

    }
}

// export default { bookControllerStore , bookListController};