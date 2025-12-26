// This function handles the "Home" logic
export const getWelcome = (req, res) => {
  res.json({ message: "Welcome to the Task Tracker API!" });
};

// This function handles "Dynamic Data" (Server Time)
export const getTime = (req, res) => {
  res.json({
    message: "Current Server Time",
    time: new Date().toLocaleTimeString(),
  });
};

// This function handles JSON input (POST request)
export const postTask = (req, res) => {
  const data = req.body;
  res.json({
    message: "Data received successfully!",
    yourData: data,
  });
};
