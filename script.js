
    const userInput = document.getElementById("userInput");
    var expresstion = '';

    function press(num){
        expresstion += num;
        userInput.value = expresstion;
    }
    function equal(){
        userInput.value = eval(expresstion);
        expresstion = '';
    }
    function erase(){
        expresstion = '';
        userInput.value = expresstion;
    }
