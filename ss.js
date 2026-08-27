const testdata = [

    {
        question:"Which symbol is used for comments in JavaScript?",
        option1:"//",
        option2:"##",
        option3:"<!-- -->",
        option4:"**"
    },

    {
        question:"Which keyword creates a variable in JavaScript?",
        option1:"int",
        option2:"var",
        option3:"string",
        option4:"float"
    },
     {
        question:"What is React?",
        option1:"Programming Language",
        option2:"JavaScript Library",
        option3:"Database",
        option4:"Operating System"
    },

    {
        question:"Which one is a JavaScript library?",
        option1:"React",
        option2:"HTML",
        option3:"CSS",
        option4:"SQL"
    },
    
    {
        question:"Which language is used for web pages?",
        option1:"HTML",
        option2:"C++",
        option3:"Python",
        option4:"Java"
    }

];


let index = 0;


function Test(t){

    const question = React.createElement(
        "h2",
        {className:"question"},
        "Question: " + t.question
    );

    const option1 = React.createElement(
        "h3",
        {className:"option"},
        "A. " + t.option1
    );

    const option2 = React.createElement(
        "h3",
        {className:"option"},
        "B. " + t.option2
    );

    const option3 = React.createElement(
        "h3",
        {className:"option"},
        "C. " + t.option3
    );

    const option4 = React.createElement(
        "h3",
        {className:"option"},
        "D. " + t.option4
    );


    const previous = React.createElement(
        "button",
        {
            onClick: function(){

                if(index > 0){
                    index--;
                    root.render(React.createElement(App));
                }

            }
        },
        "Previous"
    );


    const next = React.createElement(
        "button",
        {
            onClick: function(){

                if(index < testdata.length - 1){
                    index++;
                    root.render(React.createElement(App));
                }

            }
        },
        "Next"
    );


    const div = React.createElement(
        "div",
        {className:"test"},
        [
            question,
            option1,
            option2,
            option3,
            option4,
            previous,
            next
        ]
    );

    return div;
}


function App(){

    return Test(testdata[index]);

}


const parent = document.getElementById("root");

const root = ReactDOM.createRoot(parent);

root.render(React.createElement(App));