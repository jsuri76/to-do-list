function outer(){
    let age = 22;
    function inner(){
        age++
        console.log(age)
    }
    return inner
}

const mohan = outer()
mohan()
mohan()
mohan()



//closure
