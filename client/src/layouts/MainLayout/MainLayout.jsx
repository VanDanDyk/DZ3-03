import { useEffect, useState } from "react";
import AddInput from "../../components/AddInput/AddInput.jsx";
import Button from "../../components/Button/Button.jsx";
import ListElement from "../../components/ListElement/ListElement.jsx";
import SearchInput from "../../components/SearchInput/SearchInput";
import ThemeToggleBtn from "../../components/ThemeToggleBtn/ThemeToggleBtn.jsx";
import styles from "./MainLayout.module.css"
import { FaArrowDownAZ,FaArrowDownZA } from "react-icons/fa6";
import { HiDocumentArrowUp } from "react-icons/hi2";
import { TiArrowShuffle } from "react-icons/ti";
import { v4 as uuidv4 } from 'uuid';
import { useToDos } from "../../store/toDosStore.js";
import ErrMsg from "../../components/SearchErrMsg/ErrMsg.jsx";
import axios from "axios"
function MainLayout() {
    const {todos,searchTodos,setTodos,clearTodos,AtoZ_Sort,ZtoA_Sort,Shuffle,RemoveTodo,AddTodo,Search} = useToDos()
    const SortIconsArr = [{icon: FaArrowDownAZ, func: AtoZ_Sort},{icon: FaArrowDownZA, func: ZtoA_Sort},{icon: TiArrowShuffle, func: Shuffle},{icon: HiDocumentArrowUp, func: ()=>{return 0}}]
    useEffect(() => {axios.get('http://localhost:3001/todo').then((res) => {setTodos(res.data)})},[]) 
    return(
        <div className={styles.container}>
            <div className={styles.top}>
                <div className={styles.header}>
                    <h1>Notes App</h1>
                    <ThemeToggleBtn/>
                </div>
                <div className={styles.sortBtns}>
                    {SortIconsArr.map((el) => <Button key={uuidv4()} sortFunc={() => {el.func(todos)}} innerIcon={el.icon}/>)} 
                </div>
                <SearchInput searchFunc={(e) => {Search(todos,e.target.value)}}/>
            </div>
            <div className={styles.bottom}>
                <ul className={styles.toDoList}>
                    {(document.querySelector('.search') ? document.querySelector('.search').value.length : 0) > 0 ? (searchTodos.length > 0 ? searchTodos.map((el,i,arr) => <ListElement content={el.content} num={i} removeFunc={() => {RemoveTodo(arr,i)}}/>) : <ErrMsg/>) : todos.map((el,i,arr) => <ListElement content={el.content} num={i} removeFunc={() => {RemoveTodo(arr,i)}}/>)}
                    </ul>
                <AddInput postToDo={(newToDo) => {AddTodo(todos,newToDo)}}/>
            </div>
        </div>
    )
}

export default MainLayout
                