export const RequestHandler = async (api) => {
  try {
    const res = await api;
    if (res.status !== 200) {
      throw new Error(
        JSON.stringify({ data: null, message: res.message, status: res.status })
      );
    }
    return {
      status: res.status,
      error: null,
      message: res.data.message,
      data: res.data,
    };
  } catch (err) {
    return {
      error:err,
      status: err.status,
      message: err.message,
      data: null,
    };
  }
};
