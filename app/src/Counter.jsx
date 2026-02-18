import { useSelector,useDispatch } from "react-redux";
import { increment,decrement } from "./Redux/CounterSlice.js";
const Counter=()=>{
    const dispatch=useDispatch()
    const count=useSelector((state)=>state.counter.value)
    return(
        <>
            <button onClick={()=>dispatch(decrement())}>-</button>
            <span>{count}</span>
            <button onClick={()=>{dispatch(increment())}}>+</button>
        </>
    );
}

export default Counter