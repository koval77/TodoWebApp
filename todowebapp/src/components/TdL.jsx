//import React, { memo } from 'react';
//import PropTypes from 'prop-types';

///**
// * Table cell with left-aligned (or configurable) content.
// *
// * Props:
// * - children: cell contents
// * - className: additional CSS classes
// * - align: 'left' | 'center' | 'right' (defaults to 'left')
// * - nowrap: prevent wrapping when true
// * - title: optional title attribute
// * - onClick: optional click handler
// */
//function TdL({ children, className = '', align = 'left', nowrap = false, title, onClick, ...rest }) {
//  const style = { textAlign: align };
//  if (nowrap) style.whiteSpace = 'nowrap';

//  const classes = ['tdl', className].filter(Boolean).join(' ');

//  return (
//    <td className={classes} style={style} title={title} onClick={onClick} {...rest}>
//      {children}
//    </td>
//  );
//}

//TdL.propTypes = {
//  children: PropTypes.node,
//  className: PropTypes.string,
//  align: PropTypes.oneOf(['left', 'center', 'right']),
//  nowrap: PropTypes.bool,
//  title: PropTypes.string,
//  onClick: PropTypes.func
//};

//TdL.defaultProps = {
//  children: null,
//  className: '',
//  align: 'left',
//  nowrap: false,
//  title: undefined,
//  onClick: undefined
//};

//export default memo(TdL);

function TdL() {
    return (
        <h2>TODO app contents</h2>
    );
}
export default TdL;