import { useState } from 'react'
import styles from './AddInput.module.css'

function AddInput (props) {
    const {postToDo} = props
    const [quantity, setQuantity] = useState(0)
    return (<div className={styles.inputCont}>
        <textarea className={styles.toDoInput} maxLength={250} onChange={(e) => {setQuantity(e.target.value.length)}}></textarea>
        <p className={styles.counter}>[{quantity}/250]</p>
        <div className={styles.addButton} onClick={() => {postToDo(document.querySelector('textarea').value); document.querySelector('textarea').value=''; setQuantity(0)}}><span>+</span></div>
        </div>)
}

export default AddInput