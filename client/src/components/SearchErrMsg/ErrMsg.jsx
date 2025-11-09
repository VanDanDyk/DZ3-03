import styles from './ErrMsg.module.css'

function ErrMsg() {
    return(<li className={styles.listEl}>
        <span>{`Ничего не найдено`}</span>
        </li>)
}

export default ErrMsg