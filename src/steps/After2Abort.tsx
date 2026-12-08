import { fetchPrice } from '../api.ts';
import { useState, useRef } from 'react';

function After2Abort() {

  const [guests, setGuests] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const timerRef = useRef<number | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  const [pricedGuests, setPricedGuests] = useState<number>(0);

  const handleClick = () => {

    const newGuests = guests + 1;
    const controller = new AbortController();

    setGuests(newGuests); 

    /**
     * AbortController 개선
     * 
     * 요청이 여러 개 진행 중일 때, 무슨 요청이든 끝나기만 하면 isLoading이 false로 변경되는 문제점이 있음
     * finally에서 마지막 요청의 aborted 여부를 확인 해 isLoading을 제어하도록 개선
     * 
     */

    setIsLoading(true);

    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }

    if(controllerRef.current !== null){
      controllerRef.current.abort();
    } 

    controllerRef.current = controller;

    const delayId = setTimeout(() => {
      fetchPrice(newGuests, controller.signal).then((p) => { 
        setPrice(p);  
        setPricedGuests(newGuests);
      })
      .catch((err) => {
        if(err.name !== 'AbortError'){
          console.error('요청 실패 함 : ', err);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      })
    }, 500);

    timerRef.current = delayId;
      
  }

  return (
    <div>
      <button onClick={handleClick}>
        인원 추가
      </button>

      <p>가격: {price}원 ({pricedGuests}명 기준)</p>
      <p>선택한 인원: {guests} 명 {isLoading ? '<로딩중>' : ''}</p>
    </div>
  )
    
}

export default After2Abort
