module.exports = async (page, limit, model,query) => {
  const docs=await model.find(query).countDocuments();
  const total = Math.ceil(docs / limit);
  const next = page + 1;
  const prev = page - 1 ;
  const hasNext = page < total ? true : false;
  const hasPrev = page > 1  ? true : false;
  return {
    page,
    limit,
    total,
    next,
    prev,
    hasNext,
    hasPrev,
  };
};
