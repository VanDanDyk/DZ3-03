import styles from './ListElement.module.css'

function ListElement (props) {
    const {num,content,removeFunc} = props
    return(<li className={styles.listEl} onDoubleClick={removeFunc}>
        <span>{num+1 > 9 ? num+1 : `0${num+1}`}</span>
        <span>{content}</span>
        </li>)
}

export default ListElement