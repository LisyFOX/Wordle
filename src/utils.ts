export const joinClasses = (...classes : (string | boolean)[]) : string => classes.filter((className) => (typeof className === "string")).join(" ")

export const pseudoUniqueId = () => String(Date.now() * Math.random())

export const pickRandomItem = <T>(array : T[]) => array[Math.floor(Math.random() * array.length)]