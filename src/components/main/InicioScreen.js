
import React from "react";
import { useHistory } from 'react-router';

export const InicioScreen = () => {
  const history = useHistory()
  return (
    <>
      <div className="card m-3 ">
        <h5 className="card-header text-center">
          Inicio
        </h5>
        <div className="card-body row">
          <div className="col-12 col-lg-6 container1 mb-3" style={{cursor: "pointer"}}
          onClick={()=>history.push('/user')}>
            <img src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png" alt="Avatar" className="image1" />
            <div className="overlay1" style={{backgroundColor: "#008CBA"}}>
              <div className="text1">Usuarios</div>
            </div>
          </div>
          <div className="col-12 col-lg-6 container1 mb-3" style={{cursor: "pointer"}}
          onClick={()=>history.push('/franquicia')}>
            <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAb1BMVEX///8AAAAwMDDIyMgKCgq8vLw0NDSvr6/m5ubz8/OqqqqPj4/7+/tSUlJFRUWDg4PZ2dlMTExjY2PDw8P19fWioqKcnJx1dXUrKyuMjIzt7e0eHh4+Pj6VlZUlJSWfn58TExNtbW1XV1d6enre3t6Qmn7aAAAFDUlEQVR4nO2d63aqMBBGm6KiiIBKvWvVw/s/4ylJUKxKIBlkXP32r7oaYDZEEpIJfnwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/jMR7TNJ1YCRsFgPxnMFi03WAjoyWFXqK5ajrIF3oG/1y+l2Hac+6lqAQ664DtSW+OvQecf133HWodgQ6/Mgfhg8LhEM/0mWCF8dGwlBfPa+ylKev5PBFUVEykZHvHl++K+FOlpu8JCZSEhn4yiT4o7iSJd+v9T/Vjludi1PrERETyrCXtcqqXoH5avMiaVD1mpTlg58Hfah3XcJDXthvOSJq9k1ukPK2u281Hnpkf2ZWs/DsHfs1MLyhW0PvFA0s2OZBH2sWPuaFtzaHiU7VnUIzo6JrzJfI6Ql603X4tXAZCOF/BXMie8F517HXZG5teJLbx74lQX1sD6GGEex77XIckHc7JRUH1pt/5pvzHgmTo3mf1pvDkAEwNABDBsDQAAwZAEMDMGQADA3AkAEwNCANeU9ABwSGC8J46FkQGL7BKIajIe/J2ROBocNo5AuICAxZTz+ryXRXQ86pLkMSQ84NYp/EkPPNNCYx3BFGRM2OxJDxF1Hnzjkb8u23BUSGfFvEiMiQbTXVlZTAkGuW8prMkGm3JhR0hjzvNQGhoSCMiw5BafhFGBgVX6SGDL+JoaAyVG3OP8LYaPgnLtG5jrWpK8kthVclFn9SjLXNVd7QijA6ClSGvwrOebz0zLCeqjp6JhoR1vl7nBKxfRXShmrMW++Pz1cxuZxzqlH9WXHKnBltCBZU6kqVpyBTGYYyi1dsU7fIhnGeKTeIHZ9VUpmALI55G002M5PpptVJ8boe0WnoJ9UdkSz/QDf3pNe7ruzrmF6kpjAuaXvOSLUT5bhoZteKXmBmu7OpKDO13Y2uTUVPmXL+cC/K564x3+KWb7vdFGun9+XPVDOkhaLVl0j3kyfzZK6WXtr15eNfgsRzwEVF3VnU1H7p5MS2dSErvsrXhzniWe7L8vrmq7CkVU9/6NlVhaIS3YVEOI+fFMc4NL0C57KU1D033EP/UBy83Lciz1RIL3fEXbMlAHK7sf4wbn43nV/amulNm9xCLsbicjc8+A1uFk6GoX+5fr/TCtrINslKLffSqytpbxh6pbeH3N3k2smnCUSJWZDV6crZGaZZMCsf7H5Us6WMofT2lR7HaPnle0k2fM4mujOMNhXls8Tzv5bR8eY46wensrWcqE3d15bccGPYlPXDZ7cWs77SYPtCw23w5KvQbl5bEleHRWYYPx9daD1zL1mcWzY8LyoHT16Sm5j1x7PpoTpOC8PDdDbuG3vAL8y+DNNRBeHkznASVm2Q1mxo+eSXPjAk2S8MDcCwATC0BYYGqA2LwY9GL6+pho+hfAgqJujk1FjdF59Uw8dQPYvoD/JvmjQkPoaetFKjT6or6/raFQUfww/1rNXb+3v1HsEtzW4ZGf5+lSnlbnkY6pn3AqqsAE6GH+UX7tZ7GV8NWBkW6QCCMumBl+FPPMuVWC1J98jMkB4YGoAhA2BoAIYMgKEBGDIAhgZgyAAYGoAhA2BoAIYMgKEBGDIAhgZgyAAKQ07LDu/x3QxlYu+B61sxcoYyn856iVGxkufhD9/xQAVoucLoh5F4DxwWbfrmvTPA6U6xMO+/cxxf7Jhw/5mSyH399ejJj/ny4K1/iBYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwB/kP4+AQ0KY2vQzAAAAAElFTkSuQmCC" alt="Avatar" className="image1" />
            <div className="overlay1" style={{backgroundColor: "#e10045"}}>
              <div className="text1">Franquicias</div>
            </div>
          </div>
          <div className="col-12 col-lg-6 container1 mb-3" style={{cursor: "pointer"}}
          onClick={()=>history.push('/log')}>
            <img src="https://i.pinimg.com/originals/34/5f/4b/345f4bdf872ca4ae5367302e8664240b.png" alt="Avatar" className="image1" />
            <div className="overlay1" style={{backgroundColor: "#5cb85c"}}>
              <div className="text1">Logs</div>
            </div>
          </div>
          <div className="col-12 col-lg-6 container1 mb-3" style={{cursor: "pointer"}}
          onClick={()=>history.push('/frame')}>
            <img src="https://i.pinimg.com/originals/66/1e/98/661e98a8e38f681575da93d0a1c3f4fc.png" alt="Avatar" className="image1" />
            <div className="overlay1" style={{backgroundColor: "#f0ad4e"}}>
              <div className="text1">Widget</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
