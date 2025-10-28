import React, { useState } from 'react'
import './quiz.css'
import { quizQuestions } from '../assets/data.js'

const Quiz = () => {
  const [index, setIndex] = useState(0)
  const [lock,setlock]=useState(false);
  const [correct,setcorrect]=useState(0);
  const [showresult,setresult]=useState(false);
  const ques = quizQuestions[index]

  const handleNext = () => {
    if (index < quizQuestions.length -1) {
      setIndex(index + 1)
      setlock(false);
       const allOptions = document.querySelectorAll('li')
       allOptions.forEach((li) => {
       li.classList.remove('correct', 'wrong')
    })
    } else {
      setresult(true); 
    }
  } 
  const chk=(e,ans)=>{
    if(lock===false)
    {
        if(ques.answer===ans)
        {
            e.target.classList.add("correct");
            setlock(true);
            setcorrect(correct+1);
        }
        else
        {
        e.target.classList.add("wrong");
          setlock(true);
        }
    }
  }
  const restart=()=>{
   setIndex(0);
  setcorrect(0);
  setlock(false);
  setresult(false);
  setTimeout(() => {
    const allOptions = document.querySelectorAll('li');
    allOptions.forEach((li) => {
      li.classList.remove('correct', 'wrong');
    });
  }, 50); 

  };

  return (
    <div className='par'>
      <h1>Quiz App</h1>
      {showresult ?(
      <div className='show'>
        <h2>Your Score: {correct} / {quizQuestions.length}</h2>
        <button onClick={restart}>Restart Quiz</button>
      </div>):(
        <>
      <h2>Question {index + 1}. {ques.question}</h2>
      <ul>
        <li onClick={(e)=>{chk(e,ques.options[0])}}> a)&nbsp; &nbsp; {ques.options[0]}</li> 
        <li onClick={(e)=>{chk(e,ques.options[1])}}>b)&nbsp; &nbsp; {ques.options[1]}</li> 
        <li onClick={(e)=>{chk(e,ques.options[2])}}> c)&nbsp; &nbsp; {ques.options[2]}</li> 
        <li onClick={(e)=>{chk(e,ques.options[3])}}>d)&nbsp; &nbsp; {ques.options[3]}</li>
      </ul>
      <button onClick={handleNext}>Next</button>
      <div className='index'>
       {index + 1} of {quizQuestions.length} Questions
      </div>
      </>)
}
    </div>
  )
}

export default Quiz
