import React, { useState, useEffect } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState();

  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((response) => {
        if (response.ok) {
          //if result is ok ie 200 this will execute
          return response.json();
        }
        throw new Error("Network response was not ok");
      })
      .then((res) => {
        setData(res[currency]);
        console.log(data);
      });
  }, [currency]);
  console.log(data);
  return data;
}

export default useCurrencyInfo;
