function gradeScore(score){
    if (score >=70 && score <= 100){
        console.log("A");
    }
    else if (score >=60 && score < 70){
        console.log("B");
    }
    else if (score >=50 && score < 60){
        console.log("C");
    }
    else if (score >=40 && score < 50){
        console.log("D");
    }
    else if (score >=0 && score < 40){
        console.log("F");
    }
}
gradeScore(85);
gradeScore(62);
gradeScore(59);
gradeScore(45);
gradeScore(30);