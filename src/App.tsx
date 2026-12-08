import BeforeIsLoading from './steps/BeforeIsLoading.tsx'
import AfterDebounce from './steps/AfterDebounce.tsx'

function App(){
  return (
    <>
      <h2>기존 방식</h2>
      <BeforeIsLoading />

      <h2>Debounce 적용</h2>
      <AfterDebounce />
    </>
    )
}

export default App