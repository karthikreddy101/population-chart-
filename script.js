const ctx =
document.getElementById("populationChart");

new Chart(ctx,{

  type:"bar",

  data:{

    labels:[
      "0 - 20 Years",
      "21 - 64 Years",
      "65+ Years"
    ],

    datasets:[{

      label:"Population (Millions)",

      data:[512,807,98],

      backgroundColor:[
        "#ffeb3b",
        "#2196f3",
        "#e91e63"
      ],

      borderRadius:10

    }]

  },

  options:{

    responsive:true,

    plugins:{

      legend:{
        display:false
      }

    },

    scales:{

      y:{

        beginAtZero:true,

        ticks:{
          color:"#333"
        }

      },

      x:{

        ticks:{
          color:"#333"
        }

      }

    }

  }

});