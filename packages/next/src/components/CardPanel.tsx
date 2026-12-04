import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import { fetchMore, updateFetchedMore } from '../actions/chunk';
import {
  PC_100, PC_50, PC_33,
  TOP_BAR_HEIGHT, TOP_BAR_HEIGHT_MD, BOTTOM_BAR_HEIGHT, SEARCH_POPUP_HEIGHT,
  MD_WIDTH,
} from '../types/const';
import {
  getLinks, getIsFetchingMore, getHasFetchedMore, getSafeAreaWidth, getThemeMode,
} from '../selectors';
import { addRem, getWindowScrollHeight, throttle, toPx } from '../utils';
import vars from '../vars';

import { withTailwind } from '.';

import CardLoadingContent from './CardLoadingContent';
import CardItem from './CardItem';
import EmptyContent from './EmptyContent';
import { ClosureNotice } from './ClosureNotice';

class CardPanel extends React.PureComponent<any, any> {

  constructor(props) {
    super(props);

    this.updateScrollY = throttle(this.updateScrollY, 16);
  }

  componentDidMount() {
    window.scrollTo(0, 0);
    window.addEventListener('scroll', this.updateScrollY);
    vars.scrollPanel.scrollY = 0;
  }

  componentDidUpdate(prevProps) {
    if (this.props.listChangedCount !== prevProps.listChangedCount) {
      setTimeout(() => {
        window.scrollTo(0, 0);
        vars.scrollPanel.scrollY = 0;
      }, 100);
    }
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.updateScrollY);
  }

  updateScrollY = () => {
    // https://gist.github.com/enqtran/25c6b222a73dc497cc3a64c090fb6700
    const scrollHeight = getWindowScrollHeight();
    const windowHeight = window.innerHeight;
    const scrollY = window.scrollY;

    vars.scrollPanel.contentHeight = scrollHeight;
    vars.scrollPanel.layoutHeight = windowHeight;
    vars.scrollPanel.scrollY = scrollY;

    const { hasMore, hasFetchedMore, isFetchingMore } = this.props;
    if (!hasMore || hasFetchedMore || isFetchingMore) return;

    const windowBottom = windowHeight + scrollY;
    if (windowBottom > (scrollHeight * 0.96)) this.props.fetchMore();
  };

  onFetchMoreBtnClick = () => {
    this.props.fetchMore();
  };

  onUpdateFetchedBtnClick = () => {
    this.props.updateFetchedMore();
  };

  renderLoading() {
    vars.scrollPanel.scrollY = 0;
    return <CardLoadingContent columnWidth={this.props.columnWidth} />;
  }

  renderEmtpy() {
    vars.scrollPanel.scrollY = 0;
    return <EmptyContent />;
  }

  renderFetchMoreBtn() {
    const { tailwind } = this.props;

    return (
      <button onClick={this.onFetchMoreBtnClick} className={tailwind('group my-4 block w-full py-2 focus:outline-none')}>
        <span className={tailwind('inline-block rounded-full border border-gray-400 bg-white px-3 py-1 text-sm text-gray-500 group-hover:border-gray-500 group-hover:text-gray-600 group-focus:ring blk:border-gray-400 blk:bg-gray-900 blk:text-gray-300 blk:group-hover:border-gray-300 blk:group-hover:text-gray-200')}>More</span>
      </button>
    );
  }

  renderFetchingMore() {
    const { tailwind } = this.props;

    return (
      <div className={tailwind('flex items-center justify-center')}>
        <div className={tailwind('lds-ellipsis')}>
          <div className={tailwind('bg-gray-400 blk:bg-gray-400')} />
          <div className={tailwind('bg-gray-400 blk:bg-gray-400')} />
          <div className={tailwind('bg-gray-400 blk:bg-gray-400')} />
          <div className={tailwind('bg-gray-400 blk:bg-gray-400')} />
        </div>
      </div>
    );
  }

  renderUpdateFetchedBtn() {
    const { tailwind } = this.props;

    return (
      <button onClick={this.onUpdateFetchedBtnClick} className={tailwind('group my-4 block w-full py-2 focus:outline-none')}>
        <span className={tailwind('inline-block rounded-full border border-gray-400 bg-white px-3 py-1 text-sm text-gray-500 group-hover:border-gray-500 group-hover:text-gray-600 group-focus:ring blk:border-gray-400 blk:bg-gray-900 blk:text-gray-300 blk:group-hover:border-gray-300 blk:group-hover:text-gray-200')}>Show more</span>
      </button>
    );
  }

  renderPanel() {
    const { links, columnWidth, tailwind } = this.props;

    const colData = [];
    if (links.length > 0) {
      if (columnWidth === PC_100) {
        colData.push(links);
      } else if (columnWidth === PC_50) {
        colData.push(links.filter((_, i) => i % 2 === 0));
        colData.push(links.filter((_, i) => i % 2 === 1));
      } else if (columnWidth === PC_33) {
        colData.push(links.filter((_, i) => i % 3 === 0));
        colData.push(links.filter((_, i) => i % 3 === 1));
        colData.push(links.filter((_, i) => i % 3 === 2));
      } else {
        throw new Error(`Invalid columnWidth: ${columnWidth}`);
      }
    }

    let panelClassNames;
    if (columnWidth === PC_100) panelClassNames = 'space-x-4';
    else if (columnWidth === PC_50) panelClassNames = 'space-x-6';
    else if (columnWidth === PC_33) panelClassNames = 'space-x-8';
    else throw new Error(`Invalid columnWidth: ${columnWidth}`);

    let columnClassNames;
    if (columnWidth === PC_100) columnClassNames = 'space-y-4';
    else if (columnWidth === PC_50) columnClassNames = 'space-y-6';
    else if (columnWidth === PC_33) columnClassNames = 'space-y-8';
    else throw new Error(`Invalid columnWidth: ${columnWidth}`);

    return (
      <div className={tailwind(`flex items-start justify-evenly ${panelClassNames}`)}>
        {colData.map((colItems, i) => {
          return (
            <div key={`col-${i}`} className={tailwind(`w-full min-w-0 ${columnClassNames}`)}>
              {colItems.map(link => <CardItem key={link.id} link={link} />)}
            </div>
          );
        })}
      </div>
    );
  }

  render() {
    const {
      links, hasMore, hasFetchedMore, isFetchingMore, columnWidth, safeAreaWidth,
      tailwind,
    } = this.props;

    let fetchMoreBtn;
    if (!hasMore) fetchMoreBtn = null;
    else if (hasFetchedMore) fetchMoreBtn = this.renderUpdateFetchedBtn();
    else if (isFetchingMore) fetchMoreBtn = this.renderFetchingMore();
    else fetchMoreBtn = this.renderFetchMoreBtn();

    let paddingBottom = '1.5rem';
    if (columnWidth === PC_100) {
      paddingBottom = addRem(SEARCH_POPUP_HEIGHT, addRem(BOTTOM_BAR_HEIGHT, '1.5rem'));
    }

    const style = {
      paddingTop: safeAreaWidth < toPx(MD_WIDTH) ? TOP_BAR_HEIGHT : TOP_BAR_HEIGHT_MD,
      paddingBottom,
    };

    return (
      <div style={style} className={tailwind('relative mx-auto max-w-6xl px-4 md:px-6 lg:px-8')}>
        <div className={tailwind('pt-6 md:pt-10')}>
          <ClosureNotice />
          {!Array.isArray(links) && this.renderLoading()}
          {(Array.isArray(links) && links.length === 0) && this.renderEmtpy()}
          {(Array.isArray(links) && links.length > 0) && this.renderPanel()}
          {fetchMoreBtn}
        </div>
      </div>
    );
  }
}

CardPanel.propTypes = {
  columnWidth: PropTypes.string.isRequired,
};

const mapStateToProps = (state, props) => {
  return {
    links: getLinks(state),
    hasMore: state.display.hasMoreLinks,
    isFetchingMore: getIsFetchingMore(state),
    hasFetchedMore: getHasFetchedMore(state),
    listChangedCount: state.display.listChangedCount,
    themeMode: getThemeMode(state),
    safeAreaWidth: getSafeAreaWidth(state),
  };
};

const mapDispatchToProps = { fetchMore, updateFetchedMore };

export default connect(mapStateToProps, mapDispatchToProps)(withTailwind(CardPanel));
