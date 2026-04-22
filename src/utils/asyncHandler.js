const asyncHandler = (fn) => (req,res,next) => {
    Promise.resolve(fn(req,next).catch(next));
};

export default asyncHandler;