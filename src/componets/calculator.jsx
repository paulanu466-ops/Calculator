import { useState } from 'react';

export default function Calculator() {

    const [display, setDisplay] = useState('');

    const handleClick = (value) => {
        setDisplay(display + value);
    };

    const handleClear = () => {
        setDisplay('');
    };

    const handleDelete = () => {
        setDisplay(display.slice(0, -1));
    };

    const handleCalculate = () => {
        try {

            let expression = display
                .replaceAll('×', '*')
                .replaceAll('÷', '/')
                .replaceAll('−', '-');

            const result = Function(`'use strict'; return (${expression})`)();
            setDisplay(String(result));
        } catch (error) {
            setDisplay('Syntax Error');
        }
    };

    return (
        <div className="min-vh-100 bg-black d-flex align-items-center justify-content-center p-3">
            // Outer Card Container
            <div
                className="card border-0 rounded-4 shadow-lg p-4 w-100"
                style={{ maxWidth: '350px', backgroundColor: '#121212' }}
            >
                 //Display Screen
                <div className="mb-4">
                    <div className="text-secondary small text-end mb-1 fw-semibold">
                        CALCULATOR
                    </div>
                    <input
                        type="text"
                        className="form-control form-control-lg bg-dark text-white border-0 text-end fs-2 fw-bold shadow-none"
                        style={{
                            height: '70px',
                            borderRadius: '12px',
                            backgroundColor: '#1e1e1e'
                        }}
                        value={display || '0'}
                        readOnly
                    />
                </div>

                //Keypad Grid
                <div className="row g-2">
                    //Row 1
                    <div className="col-3">
                        <button
                            className="btn btn-secondary w-100 py-3 fw-bold rounded-3"
                            onClick={handleClear}
                        >
                            C
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-secondary w-100 py-3 fw-bold rounded-3"
                            onClick={handleDelete}
                        >
                            DEL
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-secondary w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('%')}
                        >
                            %
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-warning w-100 py-3 fw-bold text-white rounded-3"
                            onClick={() => handleClick('÷')}
                        >
                            ÷
                        </button>
                    </div>

                    // Row 2
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('7')}
                        >
                            7
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('8')}
                        >
                            8
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('9')}
                        >
                            9
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-warning w-100 py-3 fw-bold text-white rounded-3"
                            onClick={() => handleClick('×')}
                        >
                            ×
                        </button>
                    </div>

                    // Row 3
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('4')}
                        >
                            4
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('5')}
                        >
                            5
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('6')}
                        >
                            6
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-warning w-100 py-3 fw-bold text-white rounded-3"
                            onClick={() => handleClick('−')}
                        >
                            −
                        </button>
                    </div>

                    // Row 4
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('1')}
                        >
                            1
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('2')}
                        >
                            2
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('3')}
                        >
                            3
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-warning w-100 py-3 fw-bold text-white rounded-3"
                            onClick={() => handleClick('+')}
                        >
                            +
                        </button>
                    </div>

                    // Row 5
                    <div className="col-6">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('0')}
                        >
                            0
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-outline-light w-100 py-3 fw-bold rounded-3"
                            onClick={() => handleClick('.')}
                        >
                            .
                        </button>
                    </div>
                    <div className="col-3">
                        <button
                            className="btn btn-warning w-100 py-3 fw-bold text-white rounded-3"
                            onClick={handleCalculate}
                        >
                            =
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}