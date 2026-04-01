exports.handler = function (event, context) {
  // get city from URL
  var city = event.queryStringParameters.city;

  // If no city provided
  if (!city) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        message: "City is required",
      }),
    };
  }

  // get API key from Netlify
  var apiKey = process.env.OPENWEATHER_API_KEY;

  // OpenWeather URL
  var url =
    "https://api.openweathermap.org/data/2.5/weather?q=" +
    city +
    "&appid=" +
    apiKey +
    "&units=metric";

  // call the weather API
  return fetch(url)
    .then(function (response) {
      return response.json(); // convert response to JSON
    })
    .then(function (data) {
      // send data back to frontend
      return {
        statusCode: 200,
        body: JSON.stringify(data),
      };
    })
    .catch(function (error) {
      // if something goes wrong
      return {
        statusCode: 500,
        body: JSON.stringify({
          message: "Server error",
        }),
      };
    });
};
