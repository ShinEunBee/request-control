import { fetchPrice } from '../api.ts';
import { useState, useRef } from 'react';

function After1Debounce() {

  const [guests, setGuests] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const [pricedGuests, setPricedGuests] = useState<number>(0);

  const handleClick = () => {

    const newGuests = guests + 1;
    
    setGuests(newGuests); 

    /**
     * debounce로 개선
     * 
     * 최대 500ms 동안 클릭이 없을 시 요청하도록 변경
     * 
     * 문제점
     * 이전 요청이 아직 살아있음 > abortController를 이용해 취소 처리 추가 예정
     */

    setIsLoading(true);

    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    
    const delayId = setTimeout(() => {
      fetchPrice(newGuests).then((p) => { 
        setPrice(p);  
        setPricedGuests(newGuests);
      })
      .finally(() => {
        setIsLoading(false);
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

export default After1Debounce
