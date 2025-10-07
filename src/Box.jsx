import React, { useState } from "react";


export default function Box({ title, img, content }) {
    const [hide, SetHide] = useState(false)

    function show() {
        if (hide === false) {
            SetHide(true);
        }
        else {
            SetHide(false);
        }
    }

    return (

        <>

            <div className="max-w-xs mx-auto border rounded-2xl shadow p-4 w-72 h-120">

                <h1 onClick={show} style={{ cursor: "pointer" }} > {title}</h1>
                {!hide && (<div>
                    <img
                        className={
                            "w-full min-h-90 h-full object-contain rounded-md mb-3 "
                        }
                        src={img}
                        alt="img"
                    />

                    <p
                        className={
                            "text-sm text-gray-700 leading-relaxed "
                        }
                    >
                        {content}
                    </p>
                </div>)}

            </div>

            {/* <div className="max-w-xs mx-auto border rounded-2xl shadow p-4">
                <h1 onClick={() => SetHide(!hide)} className="text-xl font-bold mb-2 cursor-pointer ">{title}</h1>
                <img
                    className={
                        "w-full h-80 object-cover rounded-md mb-3 " + (hide ? "invisible" : "")
                    }
                    src={img}
                    alt="img"
                />

                <p
                    className={
                        "text-sm text-gray-700 leading-relaxed " + (hide ? "invisible" : "")
                    }
                >
                    {content}
                </p>
            </div> */}






        </>





    );
}