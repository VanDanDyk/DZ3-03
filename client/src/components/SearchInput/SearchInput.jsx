import styles from './SearchInput.module.css'
import { AiOutlineSearch } from 'react-icons/ai';

function SearchInput (props) {
    const {searchFunc} = props
    return(<div className={styles.inputContainer}>
        <AiOutlineSearch/> 
        <input type="text" placeholder='Search' onChange={searchFunc} className='search'/>
        </div>)
}

export default SearchInput