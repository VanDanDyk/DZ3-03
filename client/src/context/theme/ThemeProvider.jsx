import { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext.js'


const colors = ['black','blue','white']
export const ThemeProvider = ({ children }) => {
	const [curCol, setCurCol] = useState('black')

	useEffect(() => {
		document.getElementById('root').className = curCol
		console.log()
	}, [curCol])

	const toggleTheme = (col) => {
		setCurCol(col)
		console.log(curCol)
	}

	const value = {
		curCol,
		toggleTheme
	}

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
