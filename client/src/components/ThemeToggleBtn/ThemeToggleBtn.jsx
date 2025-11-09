import styles from './ThemeToggleBtn.module.css'
import useTheme from '../../context/theme/useTheme.js'

function ThemeToggleBtn (content,num){
    const {toggleTheme} = useTheme()
    const ThemeArr = ['black','blue','white'] 
    const clickTheme = () => {
        console.log('jbnrginerg')
        let curTheme = ThemeArr.findIndex(el => document.getElementById('root').className == el)+1
        console.log(curTheme)
        toggleTheme(curTheme > 2 ? ThemeArr[0] : ThemeArr[curTheme])
    }
    return(<div className={styles.themeBtn} onClick={() => {clickTheme()}}></div>)
}

export default ThemeToggleBtn