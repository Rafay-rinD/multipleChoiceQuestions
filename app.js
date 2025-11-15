var mcqsQuestions = [
    {
        question : "Is JavaScript easy or not?",
        option: ["Yes", "No", "Maybe", "It was easy at the beginning"],
        answer: "b",
    },
    {
        question : "IS HTML easy?",
        option: ["Yes", "No", "Very Easy", "Very Hard"],
        answer: "a",
    }
];

var score = 0;

var user = prompt("What is your Name?");
function showQuiz(){
    var countScore = 100/mcqsQuestions.length;
    for(var i=0; i<mcqsQuestions.length; i++){
        var userInput = prompt(`
        Question ${i+1} : ${mcqsQuestions[i].question}
        a) ${mcqsQuestions[i].option[0]}
        b) ${mcqsQuestions[i].option[1]}
        c) ${mcqsQuestions[i].option[2]}
        d) ${mcqsQuestions[i].option[3]}
        `)
        mcqsQuestions[i].userAnswer = userInput.toLowerCase();
        if(userInput.toLowerCase() == mcqsQuestions[i].answer){
            score = score + countScore;
        }

    }
    alert("Your total score is " + score);
}

function showOutput(){
        document.querySelector("h2").innerText = `Hello ${user}`;

        let progressColor;

    if(score<=25){
        progressColor = "bg-danger";
    }else if(score<=50){
        progressColor = "bg-warning";
    }else if(score<=75){
        progressColor = "bg-primary";
    }else if(score<=100){
        progressColor = "bg-success";
    }


    document.getElementById("display").innerHTML = `
    <div class="progress" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar ${progressColor}" style="width: ${score}%"></div>
</div>`;
        for(var i=0; i<mcqsQuestions.length; i++){
        document.getElementById("display").innerHTML += `
<div class="row my-3">
  <div class="col-sm-6 mb-3 mb-sm-0">
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">${mcqsQuestions[i].question}</h5>
        <p class="card-text">
        <ul>
        <li>${mcqsQuestions[i].option[0]}</li>
        <li>${mcqsQuestions[i].option[1]}</li>
        <li>${mcqsQuestions[i].option[2]}</li>
        <li>${mcqsQuestions[i].option[3]}</li>
</ul>
</p>
        <p class="badge text-bg-primary">The option you chose is: ${mcqsQuestions[i].userAnswer}</p>
        <p class="badge text-bg-primary">Your correct option is: ${mcqsQuestions[i].answer}</p>
      </div>
    </div>
  </div>
  </div>
    `;
    

    }
}

showQuiz();
showOutput();
