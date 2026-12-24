const chartCanvas = document.getElementById("dietChart");

new Chart(chartCanvas, {
  type: "doughnut",
  data: {
    labels: ["Bamboo", "Fruit, vegetables & panda cakes"],
    datasets: [
      {
        data: [90, 10],
        backgroundColor: ["#80a96e", "#e9b95f"],
        borderColor: ["#ffffff", "#ffffff"],
        borderWidth: 5,
        hoverOffset: 7
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "68%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          pointStyle: "circle",
          padding: 20,
          font: {
            family: "DM Sans",
            size: 12
          }
        }
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return ` ${context.label}: about ${context.raw}%`;
          }
        }
      }
    }
  }
});