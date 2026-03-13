import React, { cache } from 'react'
import plus from '../src/assets/plus.svg'
import eyeclosed from '../src/assets/eyeclosed.png'
import eyeopen from '../src/assets/eyeopen.png'
import notfound from '../src/assets/404-error.png'
import { useRef } from 'react'
import { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify'
const Manager = () => {
    const [showpass, setShowpass] = useState(false)
    const [showsave, setshowsave] = useState(false)
    const [showpassmap, setShowpassmap] = useState({})
    const handletoggle = (index) => {
        setShowpassmap((prev) => ({
            ...prev, [index]: !prev[index],
        }))
    }
    const handleye = () => {
        setShowpass(!showpass);
    }
    const [passwordArray, setPasswordArray] = useState([])
    const getpasswords = async () => {
        let data = await fetch('http://localhost:3000/')
        let pass = await data.json()
        // console.log(pass)
        setPasswordArray(pass)
    }
    useEffect(() => {
        getpasswords()
    }, [])

    const [form, setform] = useState({ site: "", username: "", password: "" })
    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
        form.site != "" && form.username != "" && form.password != "" ? setshowsave(true) : setshowsave(false)
    }

    const [isedit, setIsedit] = useState("")
    const toedit = async (idx, form) => {
        try {
            let res = await fetch('http://localhost:3000/', {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ _id: idx, ...form })
            })
            if (!res.ok) {
                throw new Error()
            }
            setform({ site: "", username: "", password: "" })
            // let data= await res.json()
            // console.log("response:",data)
            toast('Password Changed Successfully!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                style: {
                    '--toastify-color-progress-light': '#00C853', // green progress bar
                },
            });
        } catch (err) {
            toast('Something went wrong!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                style: {
                    '--toastify-color-progress-light': 'red', // green progress bar
                },
            });
        }


    }
    const tosave = async (form) => {
        try {

            let res = await fetch('http://localhost:3000/', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ ...form })


            })
            if (!res.ok) {
                throw new Error()
            }
            // let data= await res.json()
            setform({ site: "", username: "", password: "" })
            // console.log(data)
            toast('Password Saved Successfully!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                style: {
                    '--toastify-color-progress-light': '#00C853', // green progress bar
                },
            });
        } catch (err) {
            toast('Something went wrong!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                style: {
                    '--toastify-color-progress-light': 'red', // green progress bar
                },
            });
        }
    }
    const savePassword = async () => {
        if (isedit != "") {
            await toedit(isedit, form);
            setIsedit("");
        } else {
            await tosave(form);
        }
        await getpasswords()
        setshowsave(false)

    }
    const passref = useRef(null)
    const genPassword = () => {
        let chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let passwordLength = 11;
        let pass = ""
        for (let i = 0; i < passwordLength; i++) {
            let a = Math.floor(Math.random() * chars.length)
            pass += chars[a]
        }
        form.password = pass
        passref.current.value = pass

    }
    const handledit = (id, item) => {
        // if (cacheform.site != "" || cacheform.username != "" || cacheform.password != "") {
        setIsedit(id)
        setshowsave(true)
        setform({ site: item.site, username: item.username, password: item.password })
        // savePassword()
        // }

    }
    const del = async (idx) => {
        try {
            let res = await fetch('http://localhost:3000/', {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ _id: idx })
            })
            getpasswords()
            toast('Password Deleted Successfully!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                style: {
                    '--toastify-color-progress-light': '#00C853', // green progress bar
                },
            });
            // let data=await res.json()
            // console.log(data)
        } catch (err) {
            console.log(err);
            toast('Something went wrong!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                style: {
                    '--toastify-color-progress-light': 'red', // green progress bar
                },
            });
        }
    }
    const handledelete = (id) => {
        const a = confirm("Do you really want to delete this password!")
        if (a) {
            del(id)
            getpasswords()
        }

    }
    const handlecopy = (item) => {
        navigator.clipboard.writeText(item)
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            style: {
                '--toastify-color-progress-light': '#00C853', // green progress bar
            },
        });
    }

    return (
        <>
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div></div>

            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
            <div >
                <div >
                    <div className='flex flex-col items-center justify-center mt-5 gap-1 bg-gray-100/90 md:w-3/5 w-11/12 m-auto p-2 rounded-lg border  border-gray-100'>
                        <div className='text-3xl font-bold '>PassBolt</div>
                        <div className='text-xl '>Your Personalised Password Manager</div>
                        <div className='flex flex-col gap-3 w-full p-3'>
                            <input onChange={handlechange} name="site" value={form.site} placeholder="Enter website URL" className=' bg-white rounded-xl p-2 text-gray-500 focus:outline-none focus:ring-1 focus:ring-purple-700' type="text" />
                            <div className='flex gap-3 w-full items-center justify-between'>
                                <input onChange={handlechange} name="username" value={form.username} placeholder="Enter username" className=' w-full bg-white rounded-xl p-2 text-gray-500 focus:outline-none focus:ring-1 focus:ring-purple-700' type="text" />
                                <div className='relative w-full bg-white rounded-xl text-gray-500  '>
                                    <input ref={passref} onChange={handlechange} name="password" value={form.password} type={showpass ? "text" : "password"} placeholder="Enter password" className=' rounded-xl w-full p-2 focus:outline-none focus:ring-1 focus:ring-purple-700' />
                                    <img onClick={handleye} className='hover:cursor-pointer h-6 absolute right-2 top-2' src={showpass ? eyeclosed : eyeopen} alt="" />

                                </div>

                            </div>
                        </div>
                        <div className='flex items-center justify-center gap-20 w-full'>
                            <button onClick={genPassword} className='disabled:cursor-not-allowed hover:shadow-2xl cursor-pointer bg-purple-700 text-white p-2 rounded-xl hover:bg-purple-600 flex gap-1 items-center'>
                                {/* <img className='h-6' src={plus} alt="" /> */}
                                <lord-icon
                                    src="https://cdn.lordicon.com/sjoccsdj.json"
                                    trigger="hover"
                                    stroke="bold"
                                    colors="primary:#ffffff,secondary:#ffffff"
                                    style={{ width: "30px", height: "30px" }}>
                                </lord-icon>
                                <span>Generate Password</span>
                            </button>
                            <button disabled={showsave ? false : true} onClick={savePassword} className='disabled:cursor-not-allowed hover:shadow-2xl cursor-pointer bg-purple-700 text-white p-2 rounded-xl hover:bg-purple-600 flex gap-1 items-center'>
                                {/* <img className='h-6' src={plus} alt="" /> */}
                                <lord-icon
                                    src="https://cdn.lordicon.com/vjgknpfx.json"
                                    trigger="loop-on-hover"
                                    delay="500"
                                    stroke="bold"
                                    state="hover-swirl"
                                    colors="primary:#ffffff,secondary:#ffffff"
                                    style={{ width: "30px" }}>
                                </lord-icon>
                                <span>Add Password</span>
                            </button>
                        </div>
                    </div>
                    <div className='flex flex-col p-4 mt-5 gap-1 bg-gray-100/90 md:w-3/5 w-11/12 m-auto  rounded-lg border  border-gray-100'>
                        <div className='text-xl font-bold mb-2'>Your Passwords</div>
                        {passwordArray.length === 0 && <div className='flex items-center justify-center flex-col' ><img className='h-40' src={notfound} alt="404 error" /><span className='font-bold'> No Passwords found! Try saving one...</span></div>}
                        {passwordArray.length !== 0 &&


                            <div className="relative overflow-x-auto ">
                                <table className="w-full text-left rtl:text-right overflow-hidden rounded-lg">
                                    <thead className="  bg-purple-400 text-white">
                                        <tr>
                                            <th className="px-6 py-3 border-r-1">
                                                Site Name
                                            </th>
                                            <th scope="col" className="px-6 py-3 border-r-1">
                                                Username
                                            </th>
                                            <th scope="col" className="px-6 py-3 border-r-1">
                                                password
                                            </th>
                                            <th scope="col" className="px-6 py-3">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {passwordArray.map((item, index) => {
                                            return (
                                                // {console.log(item.site)}
                                                <tr key={index} className=" group bg-gray-50 border-b border-white hover:bg-gray-200">
                                                    <td className="px-6 py-1 border-r border-white w-1/2">
                                                        <a href={item.site} target='_blank'>{item.site}</a>
                                                    </td>
                                                    <td className="pl-2 py-1 border-r relative border-white w-auto">
                                                        <div className="flex items-center justify-between w-full px-1">
                                                            <span className="truncate max-w-[200px]" >
                                                                {item.username}
                                                            </span>
                                                            <img
                                                                onClick={() => handlecopy(item.username)}
                                                                className="ml-2 h-5 hover:cursor-pointer flex-shrink-0"
                                                                src="../src/assets/clipboard.png"
                                                                alt="copy"
                                                            />
                                                        </div>

                                                    </td>
                                                    <td className="px-1 py-1 py-1 border-r border-white w-1/3">
                                                        <div className='relative w-full group-hover:bg-gray-200 rounded-xl   '>
                                                            <input name="password" defaultValue={item.password} type={showpassmap[index] ? "text" : "password"} className='bg-gray-50 group-hover:bg-gray-200 rounded-xl min-w-full p-2 focus:outline-none focus:none focus:none' />
                                                            <img onClick={() => { handletoggle(index) }} className='hover:cursor-pointer h-6 absolute right-8 top-2' src={showpassmap[index] ? eyeclosed : eyeopen} alt="" />
                                                            <span onClick={() => { handlecopy(item.password) }} className='absolute right-1 top-2 hover:cursor-pointer'>
                                                                <img className='hover:cursor-pointer h-5 top-2' src="../src/assets/clipboard.png" alt="sdf" />

                                                            </span>
                                                        </div>
                                                        {/* {item.password} */}
                                                    </td>

                                                    <td className="px-1 relative">

                                                        <span onClick={() => { handledit(item._id, item) }} className='absolute right-15 top-3 hover:cursor-pointer'><lord-icon
                                                            src="https://cdn.lordicon.com/exymduqj.json"
                                                            trigger="hover"
                                                            stroke="bold"
                                                            state="hover-line"
                                                            colors="primary:#000000,secondary:#000000"
                                                            style={{ width: "20px", height: "20px" }}>
                                                        </lord-icon></span>
                                                        <span onClick={() => { handledelete(item._id) }} className='absolute right-5 top-3 hover:cursor-pointer'><lord-icon
                                                            src="https://cdn.lordicon.com/jzinekkv.json"
                                                            trigger="hover"
                                                            stroke={"bold"}
                                                            colors="primary:#000000,secondary:#000000"
                                                            style={{ width: "20px", height: "20px" }}>
                                                        </lord-icon></span>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

export default Manager
