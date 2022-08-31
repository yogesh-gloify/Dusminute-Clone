import PropTypes from 'prop-types';
import React from 'react';
import { PRIMARY_COLOR, SF_PRO_DISPLAY, NUNITO_SANS } from './AppTheme';
import Toast, {DURATION} from 'react-native-easy-toast'

const AppToast = (props) => {
    return (
         <Toast {...props} 
            ref={(toast) => this.toast = toast} 
            style={[{ backgroundColor:'red' }, props.style]}
            textStyle={[{color:'white', fontFamily: SF_PRO_DISPLAY}, props.textStyle]}
            positionValue={props.positionValue}
            fadeInDuration={props.fadeInDuration}
            fadeOutDuration={props.fadeOutDuration}
        />
    );
};

AppToast.defaultProps = {
    positionValue: 60,
    fadeInDuration: 750,
    fadeOutDuration: 1000
}

export { AppToast };