import './App.css';
import { useState } from 'react';

function App() {
  const [isw1w2, setIsw1w2] = useState(false);
  const [isw3w4, setIsw3w4] = useState(false);
  const [formData, setFormData] = useState({
    ngay: '',
    vitri: '',
    dodan: '',
    nhietdo: '',
    visinh: '',
    ph: '',
    can: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');


  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'vitri') {
      const startName = value.split('.')[0];
      switch (startName) {
        case '1':
          setIsw1w2(true);
          setIsw3w4(false);
          break;
        case '2':
          setIsw1w2(true);
          setIsw3w4(false);
          break;
        case '3':
          setIsw1w2(false);
          setIsw3w4(true);
          break;
        case '4':
          setIsw1w2(false);
          setIsw3w4(true);
          break;
        default:
          setIsw1w2(false);
          setIsw3w4(false);

      }
    }
    setFormData({
      ...formData,

      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbw5LgHhsb3PRBjL9ZtopWWH5nJbuYxP9UJpn17GnFwN9Tk6aVFK8k_ckhMiibcENsTcCQ/exec';
      if (formData.visinh == 0) {
        formData.visinh = '<1';
      }
      const data = {
        ...formData,
        dodan: "'" + formData.dodan,
        nhietdo: "'" + formData.nhietdo,
        visinh: "'" + formData.visinh,
        ph: "'" + formData.ph,
        can: "'" + formData.can,
        vitri: "W" + formData.vitri
      }
      const url = `${scriptUrl}?data=${encodeURIComponent(JSON.stringify(data))}`;

      const response = await fetch(url);
      const result = await response.json();

      if (result.status === 'success') {
        setMessage('✅ Gửi dữ liệu thành công!');
        setFormData({
          ...formData,
          vitri: '',
          dodan: '',
          nhietdo: '',
          visinh: '',
          ph: '',
          can: ''
        });
      }
    } catch (error) {
      setMessage('❌ Có lỗi xảy ra: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-200 p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl p-8">
        <div className='text-right'>  <a href='https://docs.google.com/spreadsheets/d/19ZdV3udbbbPO-0V6AvnRF3fsccN9pYCgAi9zydJ26gg/edit?gid=0#gid=0'> Xem kq </a></div>

        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Form Nhập Kết Quả Nước
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className='flex'>
            <label className="m-2 min-w-[100px]" >Ngày:</label>
            <input
              type="date"
              name="ngay"
              value={formData.ngay}
              onChange={handleChange}
              required
              placeholder="dd/mm/yyyy"
              className="flex-1 ml-4 border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div className='flex'>
            <label className="m-2 min-w-[100px]">Vị trí (W):</label>
            <input
              type="text"
              name="vitri"
              value={formData.vitri}
              onChange={handleChange}
              required
              className="flex-1 ml-4 border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div className='flex'>
            <label className="m-2 min-w-[100px]">Độ dẫn điện:</label>
            <input
              type="number"
              step="0.01"
              name="dodan"
              value={formData.dodan}
              onChange={handleChange}
              required
              className="flex-1 ml-4 border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div className='flex'>
            <label className="m-2 min-w-[100px]">Nhiệt độ:</label>
            <input
              type="number"
              step="0.01"
              name="nhietdo"
              value={formData.nhietdo}
              onChange={handleChange}
              required
              className="flex-1 ml-4 border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          {!isw1w2 && !isw3w4 && <div className='flex'>
            <label className="m-2 min-w-[100px]">Vi sinh:</label>
            <input
              type="number"
              name="visinh"
              value={formData.visinh}
              onChange={handleChange}
              required
              className="flex-1 ml-4 border border-gray-300 rounded-md px-3 py-2"
            />
          </div>}
          {
            isw1w2 && <div className='flex'>
              <label className="m-2 min-w-[100px]">pH:</label>
              <input
                type="number"
                step="0.01"
                name="ph"
                value={formData.ph}
                onChange={handleChange}
                required
                className="flex-1 ml-4 border border-gray-300 rounded-md px-3 py-2"
              />
            </div>

          }
          {isw1w2 && <div className='flex'>
            <label className="m-2 min-w-[100px]">Cặn không tan:</label>
            <input
              type="number"
              step="0.01"
              name="can"
              value={formData.can}
              onChange={handleChange}
              required
              className="flex-1 ml-4 border border-gray-300 rounded-md px-3 py-2"
            />
          </div>}



          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? '⏳ Đang gửi...' : '📤 Gửi dữ liệu'}
          </button>

          {message && (
            <div className={`text-center p-3 rounded-lg ${message.includes('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;
