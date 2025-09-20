import CodeMirror from '@uiw/react-codemirror';
import {javascript} from '@codemirror/lang-javascript';
import { useState } from 'react';


export default function Editor(){

    const [code,  setCode]= useState(`function hello(name){
        \n return 'hello' +name;\n`);

    return (
        <div className="rounded-xl">
            <CodeMirror
            value={code}
            height="400px"
            extensions={[javascript]}
            onChange={setCode}></CodeMirror>
        </div>
    )
}