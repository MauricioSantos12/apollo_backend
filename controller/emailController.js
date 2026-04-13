const EmailController = {
  sendEmail: async (req, res) => {
    const body = req.body;
    const emailApiUrl = process.env.EMAIL_API_URL;
    try {
      const response = await fetch(emailApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...body,
        }),
      });
      const parsedResponse = await response.json();
      if (response.ok) {
        res.status(200).json({ message: "Email sent successfully!" });
      } else {
        res.status(500).json({ error: "Error sending email" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: "Error sending email" });
    }
  },
};

module.exports = EmailController;
