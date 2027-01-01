import cx from 'classnames';
import React from 'react';
import { FormattedMessage } from 'react-intl';
import { IframeContent } from '@kitconcept/iframe-block-core';

import { isValidUrl } from '@kitconcept/volto-iframe-block/helpers/isValidUrl';

const IframeView = (props) => {
  const { className, data, iframeRef, isEditMode } = props;

  return (
    <div className={cx('block iframe align', data.align, className)}>
      <div className="block-container">
        {data.src && isValidUrl(data.src) ? (
          <IframeContent
            data={data}
            iframeRef={iframeRef}
            isEditMode={isEditMode}
            creditLabel={
              <FormattedMessage id="Credit" defaultMessage="Credit" />
            }
          />
        ) : (
          isEditMode && (
            <div className="invalid-url message">
              <FormattedMessage
                id="Invalid url"
                defaultMessage="This URL is not allowed."
              />
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default IframeView;
