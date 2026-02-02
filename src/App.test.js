import App from './App'

const React = require('react')
const { shallow } = require('enzyme')


describe('Test Case for Button' , ()=>{
  it('Should render button' , ()=>{
    const wrapper = shallow(<App/>)
    const btnElement = wrapper.find('#click-me')
    expect(btnElement).toHaveLength(1)
    expect(btnElement.text()).toHaveLength(8)
    expect(btnElement.text()).toEqual('Click me')
  })


  it('increments count by 1 when button is clicked', () => {
    const wrapper = shallow(<App />);
    const btnElement = wrapper.find('#click-me');
    btnElement.simulate('click');
    const text = wrapper.find('p').text();
    expect(text).toEqual('You clicked me :: 1');
  })

  test('Validate Disabled Button disabled', () => {
    const wrapper = shallow(<App />);
    const btnElement = wrapper.find('#click-me')
    expect(btnElement.prop('disabled')).toBe(true)
    });
})