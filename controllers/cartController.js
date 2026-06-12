exports.getCartForUser = (req, res, next) => {
    try {
        const userId = req.params.userId;

        res.send(`Fetching cart for user with ID: ${userId}`);
    } catch (error) {
        next(error);
    }
};

exports.addProductToCart = (req, res, next) => {
    try {
        const userId = req.params.userId;

        res.send(
            `Adding product to cart for user with ID: ${userId}`
        );
    } catch (error) {
        next(error);
    }
};