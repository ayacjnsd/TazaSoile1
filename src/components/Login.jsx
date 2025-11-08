export default function Login({onLogin}) {
return <div className='flex flex-col items-center justify-center h-screen bg-blue-100'>
<h1 className='text-3xl font-bold mb-4'>Tazasoyle Login</h1>
<form onSubmit={(e)=>{e.preventDefault(); onLogin({name:'User1'});}} className='bg-white p-6 rounded shadow-md'>
<input placeholder='Email' className='border p-2 mb-2 w-full'/>
<input placeholder='Password' type='password' className='border p-2 mb-4 w-full'/>
<button className='bg-blue-500 text-white px-4 py-2 rounded'>Login</button>
</form></div>;}