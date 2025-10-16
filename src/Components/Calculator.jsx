import { useState } from "react";
import { evaluate } from "mathjs"
export function Calculator() {

    const [Input, setInput] = useState("");
    const [Result, setResult] = useState("");

    const [buttonClassName] = "justify-center items-center";
    const [hoverClassName] = "hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"

    const handleCalculate = () => {
        try {
            //Checar se nao foi enviado nada
            if (!Input) return;
            setResult(evaluate(Input).toString());
        } catch (error) {
            setResult("Erro")
        }
    }

    //função que mostra valor na tela
    const handleClick = (val) => setInput(Input + val);

    // Função que limpa o display  inteiro
    const handleClear = () => {
        setInput("")

    }

    return (
        <div className="grid shadow-md w-[360px] text-2xl font-bold">
            {/* Estrutura do display*/}

            <div className="bg-[#CCD5AE] text-white min-h-[180px] grow flex
            flex-col justify-end items-end p-8 gap-4">
                <span className="flex w-fit justify-self-end text-xl">{Input}
                </span>
                <div className="flex justify-between w-full items-center text-
                5xl">
                    <span>=</span>
                    <span className="flex h-fit">{Result}</span>
                </div>
            </div>

            {/* Estrutura dos Botoes */}
            <div className="bg-white grow h-[480px] grid grid-cols-4">

                {/* Botão Limpar */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClear("C")}
                >
                    C
                </button>
                {/* Botão Adição */}

                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("+")}
                >
                    +
                </button>


                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("-")}
                >
                    -
                </button>


                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("/")}
                >
                    /
                </button>


                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("7")}
                >
                    7
                </button>

                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("8")}
                >
                    8
                </button>

                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("9")}
                >
                    9
                </button>


                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("*")}
                >
                    *
                </button>


                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("4")}
                >
                    4
                </button>



                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("5")}
                >
                    5
                </button>



                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("6")}
                >
                    6
                </button>

                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick(".")}
                >
                    .
                </button>


                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("1")}
                >
                    1
                </button>



                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("2")}
                >
                    2
                </button>


                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("3")}
                >
                    3
                </button>



                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleCalculate()}
                >
                    =
                </button>


            </div>
        </div>
    );
}