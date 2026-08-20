import axios from 'axios'
const Analytics = () => {
    const HandleClick= async (e)=>{
        try {
            const response= await axios.get('http://localhost:3000/api/orders/analytics',{
                withCredentials:true,
            });
            console.log(response)
        } catch (error) {
            
        }
    }
    return (
        <div className="flex justify-center items-center h-screen w-screen">
            <button
            type='submit'
            onClick={HandleClick}
            > view Analytics</button>
        </div>
    );
};

export default Analytics;