import React, { useEffect, useState } from 'react'
import "./style.css"

/* 1. Forward Functionality
        i. When no digit in the input
            Apply the new key in it and focus the immediate
        ii. When input contains a digit
           a. If cursor is at the begining: apply the new value to current input and slide it's older value
              towards right.
           b. If cursor is at the end: apply the new value to the next input and maybe focus on the next 
              to next input.
   2. Backward Functionality (Backspace functionality=> It means that elements need to remove and it will redirect to back)
   3. Arrow functionality
*/

const OtpInput = ({size=6, onSubmit}) => {

    const [inputValues, setInputValues] = useState(()=>{
        return(
            new Array(size).fill("")
        )
    });
    //console.log(inputValues)

    //focus next
    const focusNext = (currentInput)=>{
        currentInput?.nextElementSibling?.focus();
    }

    const focusPrevious = (currentInput) =>{
        currentInput?.previousElementSibling?.focus();
    }

    const focusNextToNext = (currentInput) =>{
        if(currentInput?.nextElementSibling?.nextElementSibling){
            currentInput.nextElementSibling.nextElementSibling.focus();
        }
        else{
            focusNext(currentInput);
        }
    }

    //Forward Function(Handling only numeric values):
    const handleNumericInput = (event) =>{
        const inputValue = Number(event.key)
        if(isNaN(inputValue)) return;
        const inputElement = event.target;
        const inputIndex = Number(event.target.id);
        //console.log(inputIndex)
        if(inputValues[inputIndex].length === 0){
            //No digit present in the input
            setInputValues((prev)=>{
                const newValues = [...prev];
                newValues[inputIndex] = inputValue.toString();
                return newValues;
            });
            focusNext(event.target);
        }
        else{
            //when there is a digit in current input:
            const cursorIndex = inputElement.selectionStart;
            //console.log(cursorIndex)
            if(cursorIndex ===0){
                setInputValues(prev=>{
                    const newValues = [...prev]
                    if(inputIndex < size-1){
                        newValues[inputIndex + 1] = prev[inputIndex];
                    }
                    newValues[inputIndex] = inputValue.toString();
                    return newValues;
                })
                focusNextToNext(inputElement)
            }
            else if(inputIndex + 1 < size){
                setInputValues(prev =>{
                    const newValues = [...prev];
                    newValues[inputIndex + 1] = inputValue;
                    return newValues;
                })
                focusNextToNext(inputElement);
            }
        }
    };

    const handleBackSpace = (event)=>{
        if(event.key === "Backspace"){
            const inputIndex = Number(event.target.id);
            setInputValues(prev=>{
                const newValues = [...prev];
                newValues[inputIndex] = "";
                return newValues
            });
            focusPrevious(event.target);
        }
    }

    //Arrow buttons handling
    const handleArrows = (event) =>{
        if(event.key === "ArrowRight"){
            focusNext(event.target)
        }
        else if(event.key === "ArrowLeft"){
            focusPrevious(event.target)
        }
    }

    //Key actions:
    const onKeyUp = (event) =>{
        handleNumericInput(event)
        handleBackSpace(event);
        handleArrows(event);
    };

    useEffect(()=>{
        var isValid = true;
        inputValues.forEach(inputValue =>{
            if(inputValue.length === 0) isValid = false;
        })
        isValid && onSubmit(inputValues)
    }, [inputValues])

  return (
    <div className='container'>
      <div className='otp-inputs-container'>
        {
            inputValues.map((inputValue, index)=>{
                return(
                    <input 
                    key={index.toString()} 
                    value={inputValue} 
                    id={index.toString()} 
                    onKeyUp={onKeyUp}
                    maxLength={1}
                    />
                )
            })
        }
      </div>
    </div>
  )
}

export default OtpInput