import { motion, AnimatePresence } from "motion-s"
export const remove = (arr: number[], item: number) => {
    const itemIndex = arr.findIndex((i) => i === item);
    const newArr = [...arr];
    newArr.splice(itemIndex, 1);
    return newArr;
};
export let newIndex = 0;
export const add = (arr: number[]) => {
    newIndex++;
    return [...arr, newIndex];
};
export const styles = `
body {
    width: 100vw;
    height: 100vh;
    background: linear-gradient(180deg, #ff008c 0%, rgb(211, 9, 225) 100%);
    overflow: hidden;
    padding: 0;
    margin: 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  * {
    box-sizing: border-box;
  }
  
  .container {
    display: flex;
    width: 100vw;
    height: 100vh;
    flex-direction: column;
  }

  button {
      position: fixed;
      bottom: 10px;
      left: 10px;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      border: none;
      background: white;
      font-size: 48px;
  }
  
  ul,
  li {
    padding: 0;
    margin: 0;
  }
  
  ul {
    position: fixed;
    bottom: 0;
    right: 0;
    top: 0;
    display: flex;
    flex-direction: column;
    list-style: none;
    justify-content: flex-end;
  }
  
  li {
    width: 300px;
    background: white;
    margin: 10px;
    flex: 0 0 100px;
    border-radius: 20px;
  }
  `;
