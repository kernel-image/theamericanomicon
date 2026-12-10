
const _pointObservers = [];

const pointerObserver = (domEl) => {
    
    const activePointers = new Set();
    let gesture = null;
    let _domEl = null;
    const tapDelegate = [];
    const moveDelegate = [];

    function init(domEl) {

        if (domEl && !_domEl) {
            domEl.addEventListener("pointerdown", handlePointerDown);
            domEl.addEventListener("pointermove", handlePointerMove);
            domEl.addEventListener("pointerup", handlePointerUp);
            domEl.addEventListener("pointercancel", handleCancel);
            _domEl = domEl;
        }else{
            throw new Error(`point observer initialization failed!
                domEl: ${domEl}), _domEl: ${_domEl}`);
        }
    }

    function cleanup() {
        if (_domEl) {
            _domEl.removeEventListener("pointerdown", handlePointerDown);
            _domEl.removeEventListener("pointermove", handlePointerMove);
            _domEl.removeEventListener("pointerup", handlePointerUp);
            _domEl.removeEventListener("pointercancel", handleCancel);
            _domEl = null;
        }
    }
    
    // maximum time (ms) pointer down to be considered tap
    const tapGestureTimeout = 500;

    // minimum distance (px) for move to be considered drag
    function dragThreshold(event) {
        return event.pointerType === "mouse" ? 5 : 10;
    }

    function handlePointerDown(event) {
        activePointers.add(event.pointerId);

        const invalidMouseButton =
            event.pointerType === "mouse" && event.button !== 0;

        // second finger cancels tap candidate, preventing
        // multi-touch gestures from activating a portal.
        if (
            activePointers.size > 1 ||
            !event.isPrimary ||
            invalidMouseButton
        ) {
            gesture = null;
            return;
        }

        gesture = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            startedAt: window.performance.now(),
            dragged: false,
        };
    };

    function handlePointerMove(event) {
        if (!gesture || event.pointerId !== gesture.id) return;

        const distance = Math.hypot(
            event.clientX - gesture.startX,
            event.clientY - gesture.startY,
        );

        // dragging away and returning to the origin is still
        // a drag, even if the final displacement is small.
        if (distance > dragThreshold(event)) {
            gesture.dragged = true;
        }
        broadcastMove(event);
    };

    function handlePointerUp(event) {
        activePointers.delete(event.pointerId);

        if (!gesture || event.pointerId !== gesture.id) return;

        const finishedGesture = gesture;
        gesture = null;

        const distance = Math.hypot(
            event.clientX - finishedGesture.startX,
            event.clientY - finishedGesture.startY,
        );

        const duration =
            window.performance.now() - finishedGesture.startedAt;

        const isTap =
            !finishedGesture.dragged &&
            distance <= dragThreshold(event) &&
            duration <= tapGestureTimeout;

        if (!isTap) return;
        broadcastTap(event);
    };

    function handleCancel(event) {
        activePointers.delete(event.pointerId);

        if (gesture?.id === event.pointerId) {
            gesture = null;
        }
    };

    const subscribeToTap = (callback) => {
        subscribe(tapDelegate, callback);
    }
    const unsubscribeToTap = (callback) => {
        unsubscribe(tapDelegate, callback);
    }

    const subscribeToMove = (callback) => {
        subscribe(moveDelegate, callback);
    }
    const unsubscribeToMove = (callback) => {
        unsubscribe(moveDelegate, callback);
    }

    const subscribe = (delegate, callback) => {
        if (delegate.indexOf(callback === -1)) {
            delegate.push(callback);
        }
    };

    const unsubscribe = (delegate, callback) => {
        if (delegate.indexOf(callback > -1)) {
            delegate.splice(delegate.indexOf(callback), 1);
        }
    }
    const broadcastTap = (event) => {
        tapDelegate.forEach((x) => x(event));
    }

    const broadcastMove = (event) => {
        moveDelegate.forEach((x) => x(event));
    }

    const getEl = () => {
        return _domEl;
    }

    init(domEl);

    return {
        "publicMethods":{
            subscribeToTap,
            unsubscribeToTap,
            subscribeToMove,
            unsubscribeToMove,
        },
        cleanup,
        getEl
    }
};

const getPointObserver = (domEl) => {
    for (var observer in _pointObservers) {
        if (_pointObservers[observer].getEl() === domEl) {
            return _pointObservers[observer].publicMethods;
        }
    }
    const newObserver = pointerObserver(domEl)
    _pointObservers.push(newObserver);
    return newObserver.publicMethods;
}

const removePointObserver = (domEl) => {
    for (var observer in _pointObservers) {
        if (_pointObservers[observer].getEl() === domEl) {
            _pointObservers[observer].cleanup();
            _pointObservers.splice(observer, 1);
        }
    }
}

export { getPointObserver, removePointObserver };