function Button(){
    let count = 0;
    const handleClick = (name) => {
        if(count < 3){
            count++;
            console.log(`${name}Button clicked ${count} time(s)`);
    }
    else{
        console.log("${name} stop clicking the button");
    }
    };
    
    return (<button className="button" onClick={handleClick}>Click Me</button>);
}
export default Button;