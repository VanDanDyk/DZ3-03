import styles from './Button.module.css'

function Button (props){
    const {sortFunc,innerIcon} = props
    return (<div className={styles.button} onClick={sortFunc}>{innerIcon()}</div>)
}

export default Button