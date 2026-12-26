//region block: polyfills
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
//endregion
var farbenfreunde = function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  var hypot = Math.hypot;
  //endregion
  //region block: pre-declaration
  class CharSequence {}
  class Comparable {}
  class Number_0 {}
  class asIterable$$inlined$Iterable$1 {
    constructor($this_asIterable) {
      this.$this_asIterable_1 = $this_asIterable;
    }
    iterator_jk1svi_k$() {
      // Inline function 'kotlin.sequences.asIterable.<anonymous>' call
      return this.$this_asIterable_1.iterator_jk1svi_k$();
    }
  }
  class Char {}
  class Collection {}
  class KtList {}
  class Entry {}
  class KtMap {}
  class KtSet {}
  class MutableIterable {}
  class Companion {
    constructor() {
      Companion_instance = this;
      this.MIN_VALUE_1 = new Long(0, -2147483648);
      this.MAX_VALUE_1 = new Long(-1, 2147483647);
      this.SIZE_BYTES_1 = 8;
      this.SIZE_BITS_1 = 64;
    }
  }
  class Long extends Number_0 {
    constructor(low, high) {
      Companion_getInstance();
      super();
      this.low_1 = low;
      this.high_1 = high;
    }
    compareTo_222nlo_k$(other) {
      return compare(this, other);
    }
    compareTo_hpufkf_k$(other) {
      return this.compareTo_222nlo_k$(other instanceof Long ? other : THROW_CCE());
    }
    plus_gdf42y_k$(other) {
      return add(this, other);
    }
    minus_eruey4_k$(other) {
      return subtract(this, other);
    }
    div_c9tht9_k$(other) {
      return divide(this, other);
    }
    rem_1bnzvu_k$(other) {
      return modulo(this, other);
    }
    inc_28ke_k$() {
      return this.plus_gdf42y_k$(new Long(1, 0));
    }
    unaryMinus_6uz0qp_k$() {
      return this.inv_28kx_k$().plus_gdf42y_k$(new Long(1, 0));
    }
    shl_bg8if3_k$(bitCount) {
      return shiftLeft(this, bitCount);
    }
    shr_9fl3wl_k$(bitCount) {
      return shiftRight(this, bitCount);
    }
    ushr_z7nmq8_k$(bitCount) {
      return shiftRightUnsigned(this, bitCount);
    }
    and_5hkqyb_k$(other) {
      return new Long(this.low_1 & other.low_1, this.high_1 & other.high_1);
    }
    inv_28kx_k$() {
      return new Long(~this.low_1, ~this.high_1);
    }
    toInt_1tsl84_k$() {
      return this.low_1;
    }
    toDouble_ygsx0s_k$() {
      return toNumber(this);
    }
    toString() {
      return toStringImpl(this, 10);
    }
    equals(other) {
      var tmp;
      if (other instanceof Long) {
        tmp = equalsLong(this, other);
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      return hashCode_0(this);
    }
    valueOf() {
      return this.toDouble_ygsx0s_k$();
    }
  }
  class FunctionAdapter {}
  class arrayIterator$1 {
    constructor($array) {
      this.$array_1 = $array;
      this.index_1 = 0;
    }
    hasNext_bitz1p_k$() {
      return !(this.index_1 === this.$array_1.length);
    }
    next_20eer_k$() {
      var tmp;
      if (!(this.index_1 === this.$array_1.length)) {
        var _unary__edvuaz = this.index_1;
        this.index_1 = _unary__edvuaz + 1 | 0;
        tmp = this.$array_1[_unary__edvuaz];
      } else {
        throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('' + this.index_1);
      }
      return tmp;
    }
  }
  class Digit {
    constructor() {
      Digit_instance = this;
      var tmp = this;
      // Inline function 'kotlin.intArrayOf' call
      tmp.rangeStart_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
    }
  }
  class Comparator {}
  class Unit {
    toString() {
      return 'kotlin.Unit';
    }
  }
  class AbstractCollection {
    static new_kotlin_collections_AbstractCollection_ddhn3c_k$() {
      return createThis(this);
    }
    contains_aljjnj_k$(element) {
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp;
        if (isInterface(this, Collection)) {
          tmp = this.isEmpty_y1axqb_k$();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = this.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element_0 = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'kotlin.collections.AbstractCollection.contains.<anonymous>' call
          if (equals(element_0, element)) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      return tmp$ret$0;
    }
    containsAll_bwkf3g_k$(elements) {
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp;
        if (isInterface(elements, Collection)) {
          tmp = elements.isEmpty_y1axqb_k$();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = elements.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'kotlin.collections.AbstractCollection.containsAll.<anonymous>' call
          if (!this.contains_aljjnj_k$(element)) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      return tmp$ret$0;
    }
    isEmpty_y1axqb_k$() {
      return this.get_size_woubt6_k$() === 0;
    }
    toString() {
      return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
    }
    toArray() {
      return collectionToArray(this);
    }
  }
  class AbstractMutableCollection extends AbstractCollection {
    static new_kotlin_collections_AbstractMutableCollection_jgoj1k_k$() {
      return this.new_kotlin_collections_AbstractCollection_ddhn3c_k$();
    }
    addAll_h3ej1q_k$(elements) {
      this.checkIsMutable_jn1ih0_k$();
      var modified = false;
      var _iterator__ex2g4s = elements.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        if (this.add_utx5q5_k$(element))
          modified = true;
      }
      return modified;
    }
    toJSON() {
      return this.toArray();
    }
    checkIsMutable_jn1ih0_k$() {
    }
  }
  class IteratorImpl {
    constructor($outer, $box) {
      boxApply(this, $box);
      this.$this_1 = $outer;
      this.index_1 = 0;
      this.last_1 = -1;
    }
    hasNext_bitz1p_k$() {
      return this.index_1 < this.$this_1.get_size_woubt6_k$();
    }
    next_20eer_k$() {
      if (!this.hasNext_bitz1p_k$())
        throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
      var tmp = this;
      var _unary__edvuaz = this.index_1;
      this.index_1 = _unary__edvuaz + 1 | 0;
      tmp.last_1 = _unary__edvuaz;
      return this.$this_1.get_c1px32_k$(this.last_1);
    }
    remove_ldkf9o_k$() {
      // Inline function 'kotlin.check' call
      if (!!(this.last_1 === -1)) {
        // Inline function 'kotlin.collections.IteratorImpl.remove.<anonymous>' call
        var message = 'Call next() or previous() before removing element from the iterator.';
        throw IllegalStateException.new_kotlin_IllegalStateException_w47ei6_k$(toString_1(message));
      }
      this.$this_1.removeAt_6niowx_k$(this.last_1);
      this.index_1 = this.last_1;
      this.last_1 = -1;
    }
  }
  class ListIteratorImpl extends IteratorImpl {
    constructor($outer, index, $box) {
      if ($box === VOID)
        $box = {};
      $box.$this_2 = $outer;
      super($outer, $box);
      Companion_instance_2.checkPositionIndex_w4k0on_k$(index, this.$this_2.get_size_woubt6_k$());
      this.index_1 = index;
    }
    hasPrevious_qh0629_k$() {
      return this.index_1 > 0;
    }
    previous_l2dfd5_k$() {
      if (!this.hasPrevious_qh0629_k$())
        throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
      var tmp = this;
      this.index_1 = this.index_1 - 1 | 0;
      tmp.last_1 = this.index_1;
      return this.$this_2.get_c1px32_k$(this.last_1);
    }
  }
  class AbstractMutableList extends AbstractMutableCollection {
    static new_kotlin_collections_AbstractMutableList_ddn594_k$() {
      var $this = this.new_kotlin_collections_AbstractMutableCollection_jgoj1k_k$();
      $this.modCount_1 = 0;
      return $this;
    }
    add_utx5q5_k$(element) {
      this.checkIsMutable_jn1ih0_k$();
      this.add_dl6gt3_k$(this.get_size_woubt6_k$(), element);
      return true;
    }
    iterator_jk1svi_k$() {
      return new IteratorImpl(this);
    }
    contains_aljjnj_k$(element) {
      return this.indexOf_si1fv9_k$(element) >= 0;
    }
    indexOf_si1fv9_k$(element) {
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.indexOfFirst' call
        var index = 0;
        var _iterator__ex2g4s = this.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var item = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'kotlin.collections.AbstractMutableList.indexOf.<anonymous>' call
          if (equals(item, element)) {
            tmp$ret$1 = index;
            break $l$block;
          }
          index = index + 1 | 0;
        }
        tmp$ret$1 = -1;
      }
      return tmp$ret$1;
    }
    listIterator_70e65o_k$(index) {
      return new ListIteratorImpl(this, index);
    }
    equals(other) {
      if (other === this)
        return true;
      if (!(!(other == null) ? isInterface(other, KtList) : false))
        return false;
      return Companion_instance_2.orderedEquals_jt170c_k$(this, other);
    }
    hashCode() {
      return Companion_instance_2.orderedHashCode_srkix_k$(this);
    }
  }
  class AbstractMap {
    static new_kotlin_collections_AbstractMap_5v98o7_k$() {
      var $this = createThis(this);
      $this._keys_1 = null;
      $this._values_1 = null;
      return $this;
    }
    containsKey_aw81wo_k$(key) {
      return !(implFindEntry(this, key) == null);
    }
    containsValue_yf2ykl_k$(value) {
      var tmp0 = this.get_entries_p20ztl_k$();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp;
        if (isInterface(tmp0, Collection)) {
          tmp = tmp0.isEmpty_y1axqb_k$();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'kotlin.collections.AbstractMap.containsValue.<anonymous>' call
          if (equals(element.get_value_j01efc_k$(), value)) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      return tmp$ret$0;
    }
    containsEntry_50dpfo_k$(entry) {
      if (!(!(entry == null) ? isInterface(entry, Entry) : false))
        return false;
      var key = entry.get_key_18j28a_k$();
      var value = entry.get_value_j01efc_k$();
      // Inline function 'kotlin.collections.get' call
      var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).get_wei43m_k$(key);
      if (!equals(value, ourValue)) {
        return false;
      }
      var tmp;
      if (ourValue == null) {
        // Inline function 'kotlin.collections.containsKey' call
        tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).containsKey_aw81wo_k$(key);
      } else {
        tmp = false;
      }
      if (tmp) {
        return false;
      }
      return true;
    }
    equals(other) {
      if (other === this)
        return true;
      if (!(!(other == null) ? isInterface(other, KtMap) : false))
        return false;
      if (!(this.get_size_woubt6_k$() === other.get_size_woubt6_k$()))
        return false;
      var tmp0 = other.get_entries_p20ztl_k$();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp;
        if (isInterface(tmp0, Collection)) {
          tmp = tmp0.isEmpty_y1axqb_k$();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'kotlin.collections.AbstractMap.equals.<anonymous>' call
          if (!this.containsEntry_50dpfo_k$(element)) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      return tmp$ret$0;
    }
    get_wei43m_k$(key) {
      var tmp0_safe_receiver = implFindEntry(this, key);
      return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_value_j01efc_k$();
    }
    hashCode() {
      return hashCode(this.get_entries_p20ztl_k$());
    }
    isEmpty_y1axqb_k$() {
      return this.get_size_woubt6_k$() === 0;
    }
    get_size_woubt6_k$() {
      return this.get_entries_p20ztl_k$().get_size_woubt6_k$();
    }
    toString() {
      var tmp = this.get_entries_p20ztl_k$();
      return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
    }
  }
  class AbstractMutableMap extends AbstractMap {
    static new_kotlin_collections_AbstractMutableMap_wd9kkp_k$() {
      var $this = this.new_kotlin_collections_AbstractMap_5v98o7_k$();
      $this.keysView_1 = null;
      $this.valuesView_1 = null;
      return $this;
    }
    createKeysView_aa1bmb_k$() {
      return HashMapKeysDefault.new_kotlin_collections_HashMapKeysDefault_648rfm_k$(this);
    }
    createValuesView_4isqvv_k$() {
      return HashMapValuesDefault.new_kotlin_collections_HashMapValuesDefault_49ry7k_k$(this);
    }
    get_keys_wop4xp_k$() {
      var tmp0_elvis_lhs = this.keysView_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        // Inline function 'kotlin.also' call
        var this_0 = this.createKeysView_aa1bmb_k$();
        // Inline function 'kotlin.collections.AbstractMutableMap.<get-keys>.<anonymous>' call
        this.keysView_1 = this_0;
        tmp = this_0;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      return tmp;
    }
    get_values_ksazhn_k$() {
      var tmp0_elvis_lhs = this.valuesView_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        // Inline function 'kotlin.also' call
        var this_0 = this.createValuesView_4isqvv_k$();
        // Inline function 'kotlin.collections.AbstractMutableMap.<get-values>.<anonymous>' call
        this.valuesView_1 = this_0;
        tmp = this_0;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      return tmp;
    }
    checkIsMutable_jn1ih0_k$() {
    }
  }
  class AbstractMutableSet extends AbstractMutableCollection {
    static new_kotlin_collections_AbstractMutableSet_v3jhzq_k$() {
      return this.new_kotlin_collections_AbstractMutableCollection_jgoj1k_k$();
    }
    equals(other) {
      if (other === this)
        return true;
      if (!(!(other == null) ? isInterface(other, KtSet) : false))
        return false;
      return Companion_instance_4.setEquals_mjzluv_k$(this, other);
    }
    hashCode() {
      return Companion_instance_4.unorderedHashCode_8c2ypq_k$(this);
    }
  }
  class Companion_0 {
    constructor() {
      Companion_instance_0 = this;
      var tmp = this;
      // Inline function 'kotlin.also' call
      var this_0 = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(0);
      // Inline function 'kotlin.collections.Companion.Empty.<anonymous>' call
      this_0.isReadOnly_1 = true;
      tmp.Empty_1 = this_0;
    }
  }
  class RandomAccess {}
  class ArrayList extends AbstractMutableList {
    static new_kotlin_collections_ArrayList_qfbsh5_k$(array) {
      Companion_getInstance_0();
      var $this = this.new_kotlin_collections_AbstractMutableList_ddn594_k$();
      $this.array_1 = array;
      $this.isReadOnly_1 = false;
      return $this;
    }
    static new_kotlin_collections_ArrayList_ony0vx_k$() {
      Companion_getInstance_0();
      // Inline function 'kotlin.emptyArray' call
      var tmp$ret$0 = [];
      return this.new_kotlin_collections_ArrayList_qfbsh5_k$(tmp$ret$0);
    }
    static new_kotlin_collections_ArrayList_tdd6ob_k$(initialCapacity) {
      Companion_getInstance_0();
      // Inline function 'kotlin.emptyArray' call
      var tmp$ret$0 = [];
      var $this = this.new_kotlin_collections_ArrayList_qfbsh5_k$(tmp$ret$0);
      // Inline function 'kotlin.require' call
      if (!(initialCapacity >= 0)) {
        // Inline function 'kotlin.collections.ArrayList.<init>.<anonymous>' call
        var message = 'Negative initial capacity: ' + initialCapacity;
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
      }
      return $this;
    }
    static new_kotlin_collections_ArrayList_nk3udn_k$(elements) {
      Companion_getInstance_0();
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp$ret$0 = copyToArray(elements);
      return this.new_kotlin_collections_ArrayList_qfbsh5_k$(tmp$ret$0);
    }
    get_size_woubt6_k$() {
      return this.array_1.length;
    }
    get_c1px32_k$(index) {
      var tmp = this.array_1[rangeCheck(this, index)];
      return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
    }
    set_82063s_k$(index, element) {
      this.checkIsMutable_jn1ih0_k$();
      rangeCheck(this, index);
      // Inline function 'kotlin.apply' call
      var this_0 = this.array_1[index];
      // Inline function 'kotlin.collections.ArrayList.set.<anonymous>' call
      this.array_1[index] = element;
      var tmp = this_0;
      return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
    }
    add_utx5q5_k$(element) {
      this.checkIsMutable_jn1ih0_k$();
      // Inline function 'kotlin.js.asDynamic' call
      this.array_1.push(element);
      this.modCount_1 = this.modCount_1 + 1 | 0;
      return true;
    }
    add_dl6gt3_k$(index, element) {
      this.checkIsMutable_jn1ih0_k$();
      // Inline function 'kotlin.js.asDynamic' call
      this.array_1.splice(insertionRangeCheck(this, index), 0, element);
      this.modCount_1 = this.modCount_1 + 1 | 0;
    }
    addAll_h3ej1q_k$(elements) {
      this.checkIsMutable_jn1ih0_k$();
      if (elements.isEmpty_y1axqb_k$())
        return false;
      var offset = increaseLength(this, elements.get_size_woubt6_k$());
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index = 0;
      var _iterator__ex2g4s = elements.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s.next_20eer_k$();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        // Inline function 'kotlin.collections.ArrayList.addAll.<anonymous>' call
        var index_0 = checkIndexOverflow(_unary__edvuaz);
        this.array_1[offset + index_0 | 0] = item;
      }
      this.modCount_1 = this.modCount_1 + 1 | 0;
      return true;
    }
    removeAt_6niowx_k$(index) {
      this.checkIsMutable_jn1ih0_k$();
      rangeCheck(this, index);
      this.modCount_1 = this.modCount_1 + 1 | 0;
      var tmp;
      if (index === get_lastIndex_1(this)) {
        // Inline function 'kotlin.js.asDynamic' call
        tmp = this.array_1.pop();
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        tmp = this.array_1.splice(index, 1)[0];
      }
      return tmp;
    }
    remove_cedx0m_k$(element) {
      this.checkIsMutable_jn1ih0_k$();
      var inductionVariable = 0;
      var last = this.array_1.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (equals(this.array_1[index], element)) {
            // Inline function 'kotlin.js.asDynamic' call
            this.array_1.splice(index, 1);
            this.modCount_1 = this.modCount_1 + 1 | 0;
            return true;
          }
        }
         while (inductionVariable <= last);
      return false;
    }
    clear_j9egeb_k$() {
      this.checkIsMutable_jn1ih0_k$();
      var tmp = this;
      // Inline function 'kotlin.emptyArray' call
      tmp.array_1 = [];
      this.modCount_1 = this.modCount_1 + 1 | 0;
    }
    indexOf_si1fv9_k$(element) {
      return indexOf(this.array_1, element);
    }
    toString() {
      return arrayToString(this.array_1);
    }
    toArray_jjyjqa_k$() {
      return [].slice.call(this.array_1);
    }
    toArray() {
      return this.toArray_jjyjqa_k$();
    }
    checkIsMutable_jn1ih0_k$() {
      if (this.isReadOnly_1)
        throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_cv3bvm_k$();
    }
  }
  class HashMap extends AbstractMutableMap {
    static new_kotlin_collections_HashMap_xg4pkp_k$(internalMap) {
      var $this = this.new_kotlin_collections_AbstractMutableMap_wd9kkp_k$();
      init_kotlin_collections_HashMap($this);
      $this.internalMap_1 = internalMap;
      return $this;
    }
    static new_kotlin_collections_HashMap_2a5kxx_k$() {
      return this.new_kotlin_collections_HashMap_xg4pkp_k$(InternalHashMap.new_kotlin_collections_InternalHashMap_iefrky_k$());
    }
    static new_kotlin_collections_HashMap_kycc7v_k$(initialCapacity, loadFactor) {
      return this.new_kotlin_collections_HashMap_xg4pkp_k$(InternalHashMap.new_kotlin_collections_InternalHashMap_uj162q_k$(initialCapacity, loadFactor));
    }
    static new_kotlin_collections_HashMap_5ewlp_k$(initialCapacity) {
      return this.new_kotlin_collections_HashMap_kycc7v_k$(initialCapacity, 1.0);
    }
    clear_j9egeb_k$() {
      this.internalMap_1.clear_j9egeb_k$();
    }
    containsKey_aw81wo_k$(key) {
      return this.internalMap_1.contains_vbgn2f_k$(key);
    }
    containsValue_yf2ykl_k$(value) {
      return this.internalMap_1.containsValue_yf2ykl_k$(value);
    }
    createKeysView_aa1bmb_k$() {
      return HashMapKeys.new_kotlin_collections_HashMapKeys_s1wvpe_k$(this.internalMap_1);
    }
    createValuesView_4isqvv_k$() {
      return HashMapValues.new_kotlin_collections_HashMapValues_4lttdc_k$(this.internalMap_1);
    }
    get_entries_p20ztl_k$() {
      var tmp0_elvis_lhs = this.entriesView_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        // Inline function 'kotlin.also' call
        var this_0 = HashMapEntrySet.new_kotlin_collections_HashMapEntrySet_7nlww9_k$(this.internalMap_1);
        // Inline function 'kotlin.collections.HashMap.<get-entries>.<anonymous>' call
        this.entriesView_1 = this_0;
        tmp = this_0;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      return tmp;
    }
    get_wei43m_k$(key) {
      return this.internalMap_1.get_wei43m_k$(key);
    }
    put_4fpzoq_k$(key, value) {
      return this.internalMap_1.put_4fpzoq_k$(key, value);
    }
    remove_gppy8k_k$(key) {
      return this.internalMap_1.remove_gppy8k_k$(key);
    }
    get_size_woubt6_k$() {
      return this.internalMap_1.get_size_woubt6_k$();
    }
  }
  class HashMapKeys extends AbstractMutableSet {
    static new_kotlin_collections_HashMapKeys_s1wvpe_k$(backing) {
      var $this = this.new_kotlin_collections_AbstractMutableSet_v3jhzq_k$();
      $this.backing_1 = backing;
      return $this;
    }
    get_size_woubt6_k$() {
      return this.backing_1.get_size_woubt6_k$();
    }
    isEmpty_y1axqb_k$() {
      return this.backing_1.get_size_woubt6_k$() === 0;
    }
    contains_aljjnj_k$(element) {
      return this.backing_1.contains_vbgn2f_k$(element);
    }
    add_utx5q5_k$(element) {
      throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_cv3bvm_k$();
    }
    addAll_h3ej1q_k$(elements) {
      throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_cv3bvm_k$();
    }
    iterator_jk1svi_k$() {
      return this.backing_1.keysIterator_mjslfm_k$();
    }
    checkIsMutable_jn1ih0_k$() {
      return this.backing_1.checkIsMutable_h5js84_k$();
    }
  }
  class HashMapValues extends AbstractMutableCollection {
    static new_kotlin_collections_HashMapValues_4lttdc_k$(backing) {
      var $this = this.new_kotlin_collections_AbstractMutableCollection_jgoj1k_k$();
      $this.backing_1 = backing;
      return $this;
    }
    get_size_woubt6_k$() {
      return this.backing_1.get_size_woubt6_k$();
    }
    isEmpty_y1axqb_k$() {
      return this.backing_1.get_size_woubt6_k$() === 0;
    }
    contains_m22g8e_k$(element) {
      return this.backing_1.containsValue_yf2ykl_k$(element);
    }
    contains_aljjnj_k$(element) {
      if (!(element == null ? true : !(element == null)))
        return false;
      return this.contains_m22g8e_k$((element == null ? true : !(element == null)) ? element : THROW_CCE());
    }
    add_sqnzo4_k$(element) {
      throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_cv3bvm_k$();
    }
    add_utx5q5_k$(element) {
      return this.add_sqnzo4_k$((element == null ? true : !(element == null)) ? element : THROW_CCE());
    }
    addAll_h3ejgd_k$(elements) {
      throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_cv3bvm_k$();
    }
    addAll_h3ej1q_k$(elements) {
      return this.addAll_h3ejgd_k$(elements);
    }
    iterator_jk1svi_k$() {
      return this.backing_1.valuesIterator_3ptos0_k$();
    }
    checkIsMutable_jn1ih0_k$() {
      return this.backing_1.checkIsMutable_h5js84_k$();
    }
  }
  class HashMapEntrySetBase extends AbstractMutableSet {
    static new_kotlin_collections_HashMapEntrySetBase_d1wqzd_k$(backing) {
      var $this = this.new_kotlin_collections_AbstractMutableSet_v3jhzq_k$();
      $this.backing_1 = backing;
      return $this;
    }
    get_size_woubt6_k$() {
      return this.backing_1.get_size_woubt6_k$();
    }
    isEmpty_y1axqb_k$() {
      return this.backing_1.get_size_woubt6_k$() === 0;
    }
    contains_pftbw2_k$(element) {
      return this.backing_1.containsEntry_jg6xfi_k$(element);
    }
    contains_aljjnj_k$(element) {
      if (!(!(element == null) ? isInterface(element, Entry) : false))
        return false;
      return this.contains_pftbw2_k$((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
    }
    add_k8z7xs_k$(element) {
      throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_cv3bvm_k$();
    }
    add_utx5q5_k$(element) {
      return this.add_k8z7xs_k$((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
    }
    addAll_h3ej1q_k$(elements) {
      throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_cv3bvm_k$();
    }
    containsAll_bwkf3g_k$(elements) {
      return this.backing_1.containsAllEntries_m9iqdx_k$(elements);
    }
    checkIsMutable_jn1ih0_k$() {
      return this.backing_1.checkIsMutable_h5js84_k$();
    }
  }
  class HashMapEntrySet extends HashMapEntrySetBase {
    static new_kotlin_collections_HashMapEntrySet_7nlww9_k$(backing) {
      return this.new_kotlin_collections_HashMapEntrySetBase_d1wqzd_k$(backing);
    }
    iterator_jk1svi_k$() {
      return this.backing_1.entriesIterator_or017i_k$();
    }
  }
  class HashMapKeysDefault$iterator$1 {
    constructor($entryIterator) {
      this.$entryIterator_1 = $entryIterator;
    }
    hasNext_bitz1p_k$() {
      return this.$entryIterator_1.hasNext_bitz1p_k$();
    }
    next_20eer_k$() {
      return this.$entryIterator_1.next_20eer_k$().get_key_18j28a_k$();
    }
    remove_ldkf9o_k$() {
      return this.$entryIterator_1.remove_ldkf9o_k$();
    }
  }
  class HashMapKeysDefault extends AbstractMutableSet {
    static new_kotlin_collections_HashMapKeysDefault_648rfm_k$(backingMap) {
      var $this = this.new_kotlin_collections_AbstractMutableSet_v3jhzq_k$();
      $this.backingMap_1 = backingMap;
      return $this;
    }
    add_b330zt_k$(element) {
      throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_chzcdl_k$('Add is not supported on keys');
    }
    add_utx5q5_k$(element) {
      return this.add_b330zt_k$((element == null ? true : !(element == null)) ? element : THROW_CCE());
    }
    contains_vbgn2f_k$(element) {
      return this.backingMap_1.containsKey_aw81wo_k$(element);
    }
    contains_aljjnj_k$(element) {
      if (!(element == null ? true : !(element == null)))
        return false;
      return this.contains_vbgn2f_k$((element == null ? true : !(element == null)) ? element : THROW_CCE());
    }
    iterator_jk1svi_k$() {
      var entryIterator = this.backingMap_1.get_entries_p20ztl_k$().iterator_jk1svi_k$();
      return new HashMapKeysDefault$iterator$1(entryIterator);
    }
    get_size_woubt6_k$() {
      return this.backingMap_1.get_size_woubt6_k$();
    }
    checkIsMutable_jn1ih0_k$() {
      return this.backingMap_1.checkIsMutable_jn1ih0_k$();
    }
  }
  class HashMapValuesDefault$iterator$1 {
    constructor($entryIterator) {
      this.$entryIterator_1 = $entryIterator;
    }
    hasNext_bitz1p_k$() {
      return this.$entryIterator_1.hasNext_bitz1p_k$();
    }
    next_20eer_k$() {
      return this.$entryIterator_1.next_20eer_k$().get_value_j01efc_k$();
    }
    remove_ldkf9o_k$() {
      return this.$entryIterator_1.remove_ldkf9o_k$();
    }
  }
  class HashMapValuesDefault extends AbstractMutableCollection {
    static new_kotlin_collections_HashMapValuesDefault_49ry7k_k$(backingMap) {
      var $this = this.new_kotlin_collections_AbstractMutableCollection_jgoj1k_k$();
      $this.backingMap_1 = backingMap;
      return $this;
    }
    add_sqnzo4_k$(element) {
      throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_chzcdl_k$('Add is not supported on values');
    }
    add_utx5q5_k$(element) {
      return this.add_sqnzo4_k$((element == null ? true : !(element == null)) ? element : THROW_CCE());
    }
    contains_m22g8e_k$(element) {
      return this.backingMap_1.containsValue_yf2ykl_k$(element);
    }
    contains_aljjnj_k$(element) {
      if (!(element == null ? true : !(element == null)))
        return false;
      return this.contains_m22g8e_k$((element == null ? true : !(element == null)) ? element : THROW_CCE());
    }
    iterator_jk1svi_k$() {
      var entryIterator = this.backingMap_1.get_entries_p20ztl_k$().iterator_jk1svi_k$();
      return new HashMapValuesDefault$iterator$1(entryIterator);
    }
    get_size_woubt6_k$() {
      return this.backingMap_1.get_size_woubt6_k$();
    }
    checkIsMutable_jn1ih0_k$() {
      return this.backingMap_1.checkIsMutable_jn1ih0_k$();
    }
  }
  class HashSet extends AbstractMutableSet {
    static new_kotlin_collections_HashSet_1vjklh_k$(map) {
      var $this = this.new_kotlin_collections_AbstractMutableSet_v3jhzq_k$();
      init_kotlin_collections_HashSet($this);
      $this.internalMap_1 = map;
      return $this;
    }
    static new_kotlin_collections_HashSet_ovxcsm_k$() {
      return this.new_kotlin_collections_HashSet_1vjklh_k$(InternalHashMap.new_kotlin_collections_InternalHashMap_iefrky_k$());
    }
    static new_kotlin_collections_HashSet_uopk62_k$(initialCapacity, loadFactor) {
      return this.new_kotlin_collections_HashSet_1vjklh_k$(InternalHashMap.new_kotlin_collections_InternalHashMap_uj162q_k$(initialCapacity, loadFactor));
    }
    static new_kotlin_collections_HashSet_9nbh5e_k$(initialCapacity) {
      return this.new_kotlin_collections_HashSet_uopk62_k$(initialCapacity, 1.0);
    }
    add_utx5q5_k$(element) {
      return this.internalMap_1.put_4fpzoq_k$(element, true) == null;
    }
    clear_j9egeb_k$() {
      this.internalMap_1.clear_j9egeb_k$();
    }
    contains_aljjnj_k$(element) {
      return this.internalMap_1.contains_vbgn2f_k$(element);
    }
    isEmpty_y1axqb_k$() {
      return this.internalMap_1.get_size_woubt6_k$() === 0;
    }
    iterator_jk1svi_k$() {
      return this.internalMap_1.keysIterator_mjslfm_k$();
    }
    remove_cedx0m_k$(element) {
      return !(this.internalMap_1.remove_gppy8k_k$(element) == null);
    }
    get_size_woubt6_k$() {
      return this.internalMap_1.get_size_woubt6_k$();
    }
  }
  class Companion_1 {
    constructor() {
      this.MAGIC_1 = -1640531527;
      this.INITIAL_CAPACITY_1 = 8;
      this.INITIAL_MAX_PROBE_DISTANCE_1 = 2;
      this.TOMBSTONE_1 = -1;
    }
  }
  class Itr {
    constructor(map) {
      this.map_1 = map;
      this.index_1 = 0;
      this.lastIndex_1 = -1;
      this.expectedModCount_1 = this.map_1.modCount_1;
      this.initNext_evzkid_k$();
    }
    initNext_evzkid_k$() {
      while (this.index_1 < this.map_1.length_1 && this.map_1.presenceArray_1[this.index_1] < 0) {
        this.index_1 = this.index_1 + 1 | 0;
      }
    }
    hasNext_bitz1p_k$() {
      return this.index_1 < this.map_1.length_1;
    }
    remove_ldkf9o_k$() {
      this.checkForComodification_o4dljl_k$();
      // Inline function 'kotlin.check' call
      if (!!(this.lastIndex_1 === -1)) {
        // Inline function 'kotlin.collections.Itr.remove.<anonymous>' call
        var message = 'Call next() before removing element from the iterator.';
        throw IllegalStateException.new_kotlin_IllegalStateException_w47ei6_k$(toString_1(message));
      }
      this.map_1.checkIsMutable_h5js84_k$();
      removeEntryAt(this.map_1, this.lastIndex_1);
      this.lastIndex_1 = -1;
      this.expectedModCount_1 = this.map_1.modCount_1;
    }
    checkForComodification_o4dljl_k$() {
      if (!(this.map_1.modCount_1 === this.expectedModCount_1))
        throw ConcurrentModificationException.new_kotlin_ConcurrentModificationException_fy07nh_k$();
    }
  }
  class KeysItr extends Itr {
    next_20eer_k$() {
      this.checkForComodification_o4dljl_k$();
      if (this.index_1 >= this.map_1.length_1)
        throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
      var tmp = this;
      var _unary__edvuaz = this.index_1;
      this.index_1 = _unary__edvuaz + 1 | 0;
      tmp.lastIndex_1 = _unary__edvuaz;
      var result = this.map_1.keysArray_1[this.lastIndex_1];
      this.initNext_evzkid_k$();
      return result;
    }
  }
  class ValuesItr extends Itr {
    next_20eer_k$() {
      this.checkForComodification_o4dljl_k$();
      if (this.index_1 >= this.map_1.length_1)
        throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
      var tmp = this;
      var _unary__edvuaz = this.index_1;
      this.index_1 = _unary__edvuaz + 1 | 0;
      tmp.lastIndex_1 = _unary__edvuaz;
      var result = ensureNotNull(this.map_1.valuesArray_1)[this.lastIndex_1];
      this.initNext_evzkid_k$();
      return result;
    }
  }
  class EntriesItr extends Itr {
    next_20eer_k$() {
      this.checkForComodification_o4dljl_k$();
      if (this.index_1 >= this.map_1.length_1)
        throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
      var tmp = this;
      var _unary__edvuaz = this.index_1;
      this.index_1 = _unary__edvuaz + 1 | 0;
      tmp.lastIndex_1 = _unary__edvuaz;
      var result = new EntryRef(this.map_1, this.lastIndex_1);
      this.initNext_evzkid_k$();
      return result;
    }
    nextHashCode_b13whm_k$() {
      if (this.index_1 >= this.map_1.length_1)
        throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
      var tmp = this;
      var _unary__edvuaz = this.index_1;
      this.index_1 = _unary__edvuaz + 1 | 0;
      tmp.lastIndex_1 = _unary__edvuaz;
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver = this.map_1.keysArray_1[this.lastIndex_1];
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver_0 = ensureNotNull(this.map_1.valuesArray_1)[this.lastIndex_1];
      var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
      var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
      this.initNext_evzkid_k$();
      return result;
    }
    nextAppendString_konuli_k$(sb) {
      if (this.index_1 >= this.map_1.length_1)
        throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
      var tmp = this;
      var _unary__edvuaz = this.index_1;
      this.index_1 = _unary__edvuaz + 1 | 0;
      tmp.lastIndex_1 = _unary__edvuaz;
      var key = this.map_1.keysArray_1[this.lastIndex_1];
      if (equals(key, this.map_1))
        sb.append_22ad7x_k$('(this Map)');
      else
        sb.append_t8pm91_k$(key);
      sb.append_58al37_k$(_Char___init__impl__6a9atx(61));
      var value = ensureNotNull(this.map_1.valuesArray_1)[this.lastIndex_1];
      if (equals(value, this.map_1))
        sb.append_22ad7x_k$('(this Map)');
      else
        sb.append_t8pm91_k$(value);
      this.initNext_evzkid_k$();
    }
  }
  class EntryRef {
    constructor(map, index) {
      this.map_1 = map;
      this.index_1 = index;
      this.expectedModCount_1 = this.map_1.modCount_1;
    }
    get_key_18j28a_k$() {
      checkForComodification(this);
      return this.map_1.keysArray_1[this.index_1];
    }
    get_value_j01efc_k$() {
      checkForComodification(this);
      return ensureNotNull(this.map_1.valuesArray_1)[this.index_1];
    }
    equals(other) {
      var tmp;
      var tmp_0;
      if (!(other == null) ? isInterface(other, Entry) : false) {
        tmp_0 = equals(other.get_key_18j28a_k$(), this.get_key_18j28a_k$());
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = equals(other.get_value_j01efc_k$(), this.get_value_j01efc_k$());
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver = this.get_key_18j28a_k$();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver_0 = this.get_value_j01efc_k$();
      var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
      return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    }
    toString() {
      return toString_0(this.get_key_18j28a_k$()) + '=' + toString_0(this.get_value_j01efc_k$());
    }
  }
  class InternalMap {}
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'kotlin.collections.InternalMap.containsAllEntries.<anonymous>' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.containsOtherEntry_yvdc55_k$(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  class InternalHashMap {
    static new_kotlin_collections_InternalHashMap_xusumo_k$(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
      var $this = createThis(this);
      $this.keysArray_1 = keysArray;
      $this.valuesArray_1 = valuesArray;
      $this.presenceArray_1 = presenceArray;
      $this.hashArray_1 = hashArray;
      $this.maxProbeDistance_1 = maxProbeDistance;
      $this.length_1 = length;
      $this.hashShift_1 = computeShift(Companion_instance_1, _get_hashSize__tftcho($this));
      $this.modCount_1 = 0;
      $this._size_1 = 0;
      $this.isReadOnly_1 = false;
      return $this;
    }
    get_size_woubt6_k$() {
      return this._size_1;
    }
    static new_kotlin_collections_InternalHashMap_iefrky_k$() {
      return this.new_kotlin_collections_InternalHashMap_jnbws6_k$(8);
    }
    static new_kotlin_collections_InternalHashMap_jnbws6_k$(initialCapacity) {
      return this.new_kotlin_collections_InternalHashMap_xusumo_k$(arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_1, initialCapacity)), 2, 0);
    }
    static new_kotlin_collections_InternalHashMap_uj162q_k$(initialCapacity, loadFactor) {
      var $this = this.new_kotlin_collections_InternalHashMap_jnbws6_k$(initialCapacity);
      // Inline function 'kotlin.require' call
      if (!(loadFactor > 0)) {
        // Inline function 'kotlin.collections.InternalHashMap.<init>.<anonymous>' call
        var message = 'Non-positive load factor: ' + loadFactor;
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
      }
      return $this;
    }
    containsValue_yf2ykl_k$(value) {
      return findValue(this, value) >= 0;
    }
    get_wei43m_k$(key) {
      var index = findKey(this, key);
      if (index < 0)
        return null;
      return ensureNotNull(this.valuesArray_1)[index];
    }
    contains_vbgn2f_k$(key) {
      return findKey(this, key) >= 0;
    }
    put_4fpzoq_k$(key, value) {
      var index = addKey(this, key);
      var valuesArray = allocateValuesArray(this);
      if (index < 0) {
        var oldValue = valuesArray[(-index | 0) - 1 | 0];
        valuesArray[(-index | 0) - 1 | 0] = value;
        return oldValue;
      } else {
        valuesArray[index] = value;
        return null;
      }
    }
    remove_gppy8k_k$(key) {
      this.checkIsMutable_h5js84_k$();
      var index = findKey(this, key);
      if (index < 0)
        return null;
      var oldValue = ensureNotNull(this.valuesArray_1)[index];
      removeEntryAt(this, index);
      return oldValue;
    }
    clear_j9egeb_k$() {
      this.checkIsMutable_h5js84_k$();
      var inductionVariable = 0;
      var last = this.length_1 - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var hash = this.presenceArray_1[i];
          if (hash >= 0) {
            this.hashArray_1[hash] = 0;
            this.presenceArray_1[i] = -1;
          }
        }
         while (!(i === last));
      resetRange(this.keysArray_1, 0, this.length_1);
      var tmp0_safe_receiver = this.valuesArray_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        resetRange(tmp0_safe_receiver, 0, this.length_1);
      }
      this._size_1 = 0;
      this.length_1 = 0;
      registerModification(this);
    }
    equals(other) {
      var tmp;
      if (other === this) {
        tmp = true;
      } else {
        var tmp_0;
        if (!(other == null) ? isInterface(other, KtMap) : false) {
          tmp_0 = contentEquals(this, other);
        } else {
          tmp_0 = false;
        }
        tmp = tmp_0;
      }
      return tmp;
    }
    hashCode() {
      var result = 0;
      var it = this.entriesIterator_or017i_k$();
      while (it.hasNext_bitz1p_k$()) {
        result = result + it.nextHashCode_b13whm_k$() | 0;
      }
      return result;
    }
    toString() {
      var sb = StringBuilder.new_kotlin_text_StringBuilder_wcb3z_k$(2 + imul(this._size_1, 3) | 0);
      sb.append_22ad7x_k$('{');
      var i = 0;
      var it = this.entriesIterator_or017i_k$();
      while (it.hasNext_bitz1p_k$()) {
        if (i > 0) {
          sb.append_22ad7x_k$(', ');
        }
        it.nextAppendString_konuli_k$(sb);
        i = i + 1 | 0;
      }
      sb.append_22ad7x_k$('}');
      return sb.toString();
    }
    checkIsMutable_h5js84_k$() {
      if (this.isReadOnly_1)
        throw UnsupportedOperationException.new_kotlin_UnsupportedOperationException_cv3bvm_k$();
    }
    containsEntry_jg6xfi_k$(entry) {
      var index = findKey(this, entry.get_key_18j28a_k$());
      if (index < 0)
        return false;
      return equals(ensureNotNull(this.valuesArray_1)[index], entry.get_value_j01efc_k$());
    }
    containsOtherEntry_yvdc55_k$(entry) {
      return this.containsEntry_jg6xfi_k$(isInterface(entry, Entry) ? entry : THROW_CCE());
    }
    keysIterator_mjslfm_k$() {
      return new KeysItr(this);
    }
    valuesIterator_3ptos0_k$() {
      return new ValuesItr(this);
    }
    entriesIterator_or017i_k$() {
      return new EntriesItr(this);
    }
  }
  class LinkedHashMap extends HashMap {
    static new_kotlin_collections_LinkedHashMap_ga0any_k$() {
      var $this = this.new_kotlin_collections_HashMap_2a5kxx_k$();
      init_kotlin_collections_LinkedHashMap($this);
      return $this;
    }
    static new_kotlin_collections_LinkedHashMap_31p40q_k$(initialCapacity) {
      var $this = this.new_kotlin_collections_HashMap_5ewlp_k$(initialCapacity);
      init_kotlin_collections_LinkedHashMap($this);
      return $this;
    }
    checkIsMutable_jn1ih0_k$() {
      return this.internalMap_1.checkIsMutable_h5js84_k$();
    }
  }
  class Exception extends Error {
    static new_kotlin_Exception_f32mds_k$() {
      var $this = createThis(this);
      init_kotlin_Exception($this);
      setPropertiesToThrowableInstance($this);
      return $this;
    }
    static new_kotlin_Exception_hsqbop_k$(message) {
      var $this = createThis(this);
      init_kotlin_Exception($this);
      setPropertiesToThrowableInstance($this, message);
      return $this;
    }
  }
  class RuntimeException extends Exception {
    static new_kotlin_RuntimeException_29f9zq_k$() {
      var $this = this.new_kotlin_Exception_f32mds_k$();
      init_kotlin_RuntimeException($this);
      return $this;
    }
    static new_kotlin_RuntimeException_xu1s8h_k$(message) {
      var $this = this.new_kotlin_Exception_hsqbop_k$(message);
      init_kotlin_RuntimeException($this);
      return $this;
    }
  }
  class IllegalArgumentException extends RuntimeException {
    static new_kotlin_IllegalArgumentException_pv5o3f_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_IllegalArgumentException($this);
      return $this;
    }
    static new_kotlin_IllegalArgumentException_sfqr8_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_IllegalArgumentException($this);
      return $this;
    }
  }
  class IllegalStateException extends RuntimeException {
    static new_kotlin_IllegalStateException_1wtnp1_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_IllegalStateException($this);
      return $this;
    }
    static new_kotlin_IllegalStateException_w47ei6_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_IllegalStateException($this);
      return $this;
    }
  }
  class UnsupportedOperationException extends RuntimeException {
    static new_kotlin_UnsupportedOperationException_cv3bvm_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_UnsupportedOperationException($this);
      return $this;
    }
    static new_kotlin_UnsupportedOperationException_chzcdl_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_UnsupportedOperationException($this);
      return $this;
    }
  }
  class NoSuchElementException extends RuntimeException {
    static new_kotlin_NoSuchElementException_wy3d4q_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_NoSuchElementException($this);
      return $this;
    }
    static new_kotlin_NoSuchElementException_eborbh_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_NoSuchElementException($this);
      return $this;
    }
  }
  class IndexOutOfBoundsException extends RuntimeException {
    static new_kotlin_IndexOutOfBoundsException_cc7xqw_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_IndexOutOfBoundsException($this);
      return $this;
    }
    static new_kotlin_IndexOutOfBoundsException_ddr8db_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_IndexOutOfBoundsException($this);
      return $this;
    }
  }
  class ConcurrentModificationException extends RuntimeException {
    static new_kotlin_ConcurrentModificationException_fy07nh_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_ConcurrentModificationException($this);
      return $this;
    }
    static new_kotlin_ConcurrentModificationException_snpq2y_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_ConcurrentModificationException($this);
      return $this;
    }
  }
  class ArithmeticException extends RuntimeException {
    static new_kotlin_ArithmeticException_t7nj4q_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_ArithmeticException($this);
      return $this;
    }
    static new_kotlin_ArithmeticException_y2sjkx_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_ArithmeticException($this);
      return $this;
    }
  }
  class NullPointerException extends RuntimeException {
    static new_kotlin_NullPointerException_q6jd54_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_NullPointerException($this);
      return $this;
    }
  }
  class ClassCastException extends RuntimeException {
    static new_kotlin_ClassCastException_zhuhe1_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_ClassCastException($this);
      return $this;
    }
  }
  class UninitializedPropertyAccessException extends RuntimeException {
    static new_kotlin_UninitializedPropertyAccessException_l975ei_k$() {
      var $this = this.new_kotlin_RuntimeException_29f9zq_k$();
      init_kotlin_UninitializedPropertyAccessException($this);
      return $this;
    }
    static new_kotlin_UninitializedPropertyAccessException_egi92l_k$(message) {
      var $this = this.new_kotlin_RuntimeException_xu1s8h_k$(message);
      init_kotlin_UninitializedPropertyAccessException($this);
      return $this;
    }
  }
  class KProperty1 {}
  class StringBuilder {
    static new_kotlin_text_StringBuilder_7at1nh_k$(content) {
      var $this = createThis(this);
      $this.string_1 = content;
      return $this;
    }
    static new_kotlin_text_StringBuilder_wcb3z_k$(capacity) {
      return this.new_kotlin_text_StringBuilder_u46mrb_k$();
    }
    static new_kotlin_text_StringBuilder_u46mrb_k$() {
      return this.new_kotlin_text_StringBuilder_7at1nh_k$('');
    }
    get_length_g42xv3_k$() {
      // Inline function 'kotlin.js.asDynamic' call
      return this.string_1.length;
    }
    get_kdzpvg_k$(index) {
      // Inline function 'kotlin.text.getOrElse' call
      var this_0 = this.string_1;
      var tmp;
      if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
        tmp = charSequenceGet(this_0, index);
      } else {
        throw IndexOutOfBoundsException.new_kotlin_IndexOutOfBoundsException_ddr8db_k$('index: ' + index + ', length: ' + this.get_length_g42xv3_k$() + '}');
      }
      return tmp;
    }
    subSequence_hm5hnj_k$(startIndex, endIndex) {
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      return this.string_1.substring(startIndex, endIndex);
    }
    append_58al37_k$(value) {
      this.string_1 = this.string_1 + toString(value);
      return this;
    }
    append_jgojdo_k$(value) {
      this.string_1 = this.string_1 + toString_0(value);
      return this;
    }
    append_t8pm91_k$(value) {
      this.string_1 = this.string_1 + toString_0(value);
      return this;
    }
    append_22ad7x_k$(value) {
      var tmp = this;
      var tmp_0 = this.string_1;
      tmp.string_1 = tmp_0 + (value == null ? 'null' : value);
      return this;
    }
    toString() {
      return this.string_1;
    }
  }
  class Companion_2 {
    constructor() {
      this.maxArraySize_1 = 2147483639;
    }
    checkElementIndex_s0yg86_k$(index, size) {
      if (index < 0 || index >= size) {
        throw IndexOutOfBoundsException.new_kotlin_IndexOutOfBoundsException_ddr8db_k$('index: ' + index + ', size: ' + size);
      }
    }
    checkPositionIndex_w4k0on_k$(index, size) {
      if (index < 0 || index > size) {
        throw IndexOutOfBoundsException.new_kotlin_IndexOutOfBoundsException_ddr8db_k$('index: ' + index + ', size: ' + size);
      }
    }
    checkRangeIndexes_mmy49x_k$(fromIndex, toIndex, size) {
      if (fromIndex < 0 || toIndex > size) {
        throw IndexOutOfBoundsException.new_kotlin_IndexOutOfBoundsException_ddr8db_k$('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
      }
      if (fromIndex > toIndex) {
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
      }
    }
    newCapacity_k5ozfy_k$(oldCapacity, minCapacity) {
      var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
      if ((newCapacity - minCapacity | 0) < 0)
        newCapacity = minCapacity;
      if ((newCapacity - 2147483639 | 0) > 0)
        newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
      return newCapacity;
    }
    orderedHashCode_srkix_k$(c) {
      var hashCode_0 = 1;
      var _iterator__ex2g4s = c.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var e = _iterator__ex2g4s.next_20eer_k$();
        var tmp = imul(31, hashCode_0);
        var tmp1_elvis_lhs = e == null ? null : hashCode(e);
        hashCode_0 = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
      }
      return hashCode_0;
    }
    orderedEquals_jt170c_k$(c, other) {
      if (!(c.get_size_woubt6_k$() === other.get_size_woubt6_k$()))
        return false;
      var otherIterator = other.iterator_jk1svi_k$();
      var _iterator__ex2g4s = c.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var elem = _iterator__ex2g4s.next_20eer_k$();
        var elemOther = otherIterator.next_20eer_k$();
        if (!equals(elem, elemOther)) {
          return false;
        }
      }
      return true;
    }
  }
  class Companion_3 {}
  class Companion_4 {
    unorderedHashCode_8c2ypq_k$(c) {
      var hashCode_0 = 0;
      var _iterator__ex2g4s = c.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        var tmp = hashCode_0;
        var tmp1_elvis_lhs = element == null ? null : hashCode(element);
        hashCode_0 = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
      }
      return hashCode_0;
    }
    setEquals_mjzluv_k$(c, other) {
      if (!(c.get_size_woubt6_k$() === other.get_size_woubt6_k$()))
        return false;
      return c.containsAll_bwkf3g_k$(other);
    }
  }
  class Companion_5 {
    constructor() {
      Companion_instance_5 = this;
      var tmp = this;
      // Inline function 'kotlin.emptyArray' call
      tmp.emptyElementData_1 = [];
      this.defaultMinCapacity_1 = 10;
    }
  }
  class ArrayDeque extends AbstractMutableList {
    get_size_woubt6_k$() {
      return this.size_1;
    }
    static new_kotlin_collections_ArrayDeque_sf0swv_k$() {
      Companion_getInstance_5();
      var $this = this.new_kotlin_collections_AbstractMutableList_ddn594_k$();
      init_kotlin_collections_ArrayDeque($this);
      $this.elementData_1 = Companion_getInstance_5().emptyElementData_1;
      return $this;
    }
    isEmpty_y1axqb_k$() {
      return this.size_1 === 0;
    }
    addFirst_7io6zl_k$(element) {
      registerModification_0(this);
      ensureCapacity_0(this, this.size_1 + 1 | 0);
      this.head_1 = decremented(this, this.head_1);
      this.elementData_1[this.head_1] = element;
      this.size_1 = this.size_1 + 1 | 0;
    }
    addLast_gaaijb_k$(element) {
      registerModification_0(this);
      ensureCapacity_0(this, this.size_1 + 1 | 0);
      var tmp = this.elementData_1;
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index = this.size_1;
      tmp[positiveMod(this, this.head_1 + index | 0)] = element;
      this.size_1 = this.size_1 + 1 | 0;
    }
    removeFirst_58pi0k_k$() {
      if (this.isEmpty_y1axqb_k$())
        throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('ArrayDeque is empty.');
      registerModification_0(this);
      // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
      var internalIndex = this.head_1;
      var tmp = this.elementData_1[internalIndex];
      var element = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
      this.elementData_1[this.head_1] = null;
      this.head_1 = incremented(this, this.head_1);
      this.size_1 = this.size_1 - 1 | 0;
      return element;
    }
    removeLast_i5wx8a_k$() {
      if (this.isEmpty_y1axqb_k$())
        throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('ArrayDeque is empty.');
      registerModification_0(this);
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index = get_lastIndex_1(this);
      var internalLastIndex = positiveMod(this, this.head_1 + index | 0);
      // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
      var tmp = this.elementData_1[internalLastIndex];
      var element = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
      this.elementData_1[internalLastIndex] = null;
      this.size_1 = this.size_1 - 1 | 0;
      return element;
    }
    removeLastOrNull_nruucc_k$() {
      return this.isEmpty_y1axqb_k$() ? null : this.removeLast_i5wx8a_k$();
    }
    add_utx5q5_k$(element) {
      this.addLast_gaaijb_k$(element);
      return true;
    }
    add_dl6gt3_k$(index, element) {
      Companion_instance_2.checkPositionIndex_w4k0on_k$(index, this.size_1);
      if (index === this.size_1) {
        this.addLast_gaaijb_k$(element);
        return Unit_instance;
      } else if (index === 0) {
        this.addFirst_7io6zl_k$(element);
        return Unit_instance;
      }
      registerModification_0(this);
      ensureCapacity_0(this, this.size_1 + 1 | 0);
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var internalIndex = positiveMod(this, this.head_1 + index | 0);
      if (index < (this.size_1 + 1 | 0) >> 1) {
        var decrementedInternalIndex = decremented(this, internalIndex);
        var decrementedHead = decremented(this, this.head_1);
        if (decrementedInternalIndex >= this.head_1) {
          this.elementData_1[decrementedHead] = this.elementData_1[this.head_1];
          var tmp0 = this.elementData_1;
          var tmp1 = this.elementData_1;
          var tmp2 = this.head_1;
          var tmp3 = this.head_1 + 1 | 0;
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex = decrementedInternalIndex + 1 | 0;
          arrayCopy(tmp0, tmp1, tmp2, tmp3, endIndex);
        } else {
          var tmp5 = this.elementData_1;
          var tmp6 = this.elementData_1;
          var tmp7 = this.head_1 - 1 | 0;
          var tmp8 = this.head_1;
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex_0 = this.elementData_1.length;
          arrayCopy(tmp5, tmp6, tmp7, tmp8, endIndex_0);
          this.elementData_1[this.elementData_1.length - 1 | 0] = this.elementData_1[0];
          var tmp10 = this.elementData_1;
          var tmp11 = this.elementData_1;
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex_1 = decrementedInternalIndex + 1 | 0;
          arrayCopy(tmp10, tmp11, 0, 1, endIndex_1);
        }
        this.elementData_1[decrementedInternalIndex] = element;
        this.head_1 = decrementedHead;
      } else {
        // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
        var index_0 = this.size_1;
        var tail = positiveMod(this, this.head_1 + index_0 | 0);
        if (internalIndex < tail) {
          var tmp15 = this.elementData_1;
          var tmp16 = this.elementData_1;
          // Inline function 'kotlin.collections.copyInto' call
          var destinationOffset = internalIndex + 1 | 0;
          arrayCopy(tmp15, tmp16, destinationOffset, internalIndex, tail);
        } else {
          var tmp20 = this.elementData_1;
          // Inline function 'kotlin.collections.copyInto' call
          var destination = this.elementData_1;
          arrayCopy(tmp20, destination, 1, 0, tail);
          this.elementData_1[0] = this.elementData_1[this.elementData_1.length - 1 | 0];
          var tmp25 = this.elementData_1;
          var tmp26 = this.elementData_1;
          var tmp27 = internalIndex + 1 | 0;
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex_2 = this.elementData_1.length - 1 | 0;
          arrayCopy(tmp25, tmp26, tmp27, internalIndex, endIndex_2);
        }
        this.elementData_1[internalIndex] = element;
      }
      this.size_1 = this.size_1 + 1 | 0;
    }
    addAll_h3ej1q_k$(elements) {
      if (elements.isEmpty_y1axqb_k$())
        return false;
      registerModification_0(this);
      ensureCapacity_0(this, this.size_1 + elements.get_size_woubt6_k$() | 0);
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index = this.size_1;
      var tmp$ret$0 = positiveMod(this, this.head_1 + index | 0);
      copyCollectionElements(this, tmp$ret$0, elements);
      return true;
    }
    get_c1px32_k$(index) {
      Companion_instance_2.checkElementIndex_s0yg86_k$(index, this.size_1);
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
      var internalIndex = positiveMod(this, this.head_1 + index | 0);
      var tmp = this.elementData_1[internalIndex];
      return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
    }
    set_82063s_k$(index, element) {
      Companion_instance_2.checkElementIndex_s0yg86_k$(index, this.size_1);
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var internalIndex = positiveMod(this, this.head_1 + index | 0);
      // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
      var tmp = this.elementData_1[internalIndex];
      var oldElement = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
      this.elementData_1[internalIndex] = element;
      return oldElement;
    }
    contains_aljjnj_k$(element) {
      return !(this.indexOf_si1fv9_k$(element) === -1);
    }
    indexOf_si1fv9_k$(element) {
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index = this.size_1;
      var tail = positiveMod(this, this.head_1 + index | 0);
      if (this.head_1 < tail) {
        var inductionVariable = this.head_1;
        if (inductionVariable < tail)
          do {
            var index_0 = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            if (equals(element, this.elementData_1[index_0]))
              return index_0 - this.head_1 | 0;
          }
           while (inductionVariable < tail);
      } else if (this.head_1 >= tail) {
        var inductionVariable_0 = this.head_1;
        var last = this.elementData_1.length;
        if (inductionVariable_0 < last)
          do {
            var index_1 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals(element, this.elementData_1[index_1]))
              return index_1 - this.head_1 | 0;
          }
           while (inductionVariable_0 < last);
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < tail)
          do {
            var index_2 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (equals(element, this.elementData_1[index_2]))
              return (index_2 + this.elementData_1.length | 0) - this.head_1 | 0;
          }
           while (inductionVariable_1 < tail);
      }
      return -1;
    }
    removeAt_6niowx_k$(index) {
      Companion_instance_2.checkElementIndex_s0yg86_k$(index, this.size_1);
      if (index === get_lastIndex_1(this)) {
        return this.removeLast_i5wx8a_k$();
      } else if (index === 0) {
        return this.removeFirst_58pi0k_k$();
      }
      registerModification_0(this);
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var internalIndex = positiveMod(this, this.head_1 + index | 0);
      // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
      var tmp = this.elementData_1[internalIndex];
      var element = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
      if (index < this.size_1 >> 1) {
        if (internalIndex >= this.head_1) {
          var tmp0 = this.elementData_1;
          var tmp1 = this.elementData_1;
          var tmp2 = this.head_1 + 1 | 0;
          // Inline function 'kotlin.collections.copyInto' call
          var startIndex = this.head_1;
          arrayCopy(tmp0, tmp1, tmp2, startIndex, internalIndex);
        } else {
          var tmp5 = this.elementData_1;
          // Inline function 'kotlin.collections.copyInto' call
          var destination = this.elementData_1;
          arrayCopy(tmp5, destination, 1, 0, internalIndex);
          this.elementData_1[0] = this.elementData_1[this.elementData_1.length - 1 | 0];
          var tmp10 = this.elementData_1;
          var tmp11 = this.elementData_1;
          var tmp12 = this.head_1 + 1 | 0;
          var tmp13 = this.head_1;
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex = this.elementData_1.length - 1 | 0;
          arrayCopy(tmp10, tmp11, tmp12, tmp13, endIndex);
        }
        this.elementData_1[this.head_1] = null;
        this.head_1 = incremented(this, this.head_1);
      } else {
        // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
        var index_0 = get_lastIndex_1(this);
        var internalLastIndex = positiveMod(this, this.head_1 + index_0 | 0);
        if (internalIndex <= internalLastIndex) {
          var tmp15 = this.elementData_1;
          var tmp16 = this.elementData_1;
          var tmp18 = internalIndex + 1 | 0;
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex_0 = internalLastIndex + 1 | 0;
          arrayCopy(tmp15, tmp16, internalIndex, tmp18, endIndex_0);
        } else {
          var tmp20 = this.elementData_1;
          var tmp21 = this.elementData_1;
          var tmp23 = internalIndex + 1 | 0;
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex_1 = this.elementData_1.length;
          arrayCopy(tmp20, tmp21, internalIndex, tmp23, endIndex_1);
          this.elementData_1[this.elementData_1.length - 1 | 0] = this.elementData_1[0];
          var tmp25 = this.elementData_1;
          var tmp26 = this.elementData_1;
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex_2 = internalLastIndex + 1 | 0;
          arrayCopy(tmp25, tmp26, 0, 1, endIndex_2);
        }
        this.elementData_1[internalLastIndex] = null;
      }
      this.size_1 = this.size_1 - 1 | 0;
      return element;
    }
    clear_j9egeb_k$() {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.isEmpty_y1axqb_k$()) {
        registerModification_0(this);
        // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
        var index = this.size_1;
        var tail = positiveMod(this, this.head_1 + index | 0);
        nullifyNonEmpty(this, this.head_1, tail);
      }
      this.head_1 = 0;
      this.size_1 = 0;
    }
    toArray_6cwqme_k$(array) {
      var tmp = array.length >= this.size_1 ? array : arrayOfNulls(array, this.size_1);
      var dest = isArray(tmp) ? tmp : THROW_CCE();
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index = this.size_1;
      var tail = positiveMod(this, this.head_1 + index | 0);
      if (this.head_1 < tail) {
        var tmp0 = this.elementData_1;
        // Inline function 'kotlin.collections.copyInto' call
        var startIndex = this.head_1;
        arrayCopy(tmp0, dest, 0, startIndex, tail);
      } else {
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!this.isEmpty_y1axqb_k$()) {
          var tmp6 = this.elementData_1;
          var tmp9 = this.head_1;
          // Inline function 'kotlin.collections.copyInto' call
          var endIndex = this.elementData_1.length;
          arrayCopy(tmp6, dest, 0, tmp9, endIndex);
          var tmp11 = this.elementData_1;
          // Inline function 'kotlin.collections.copyInto' call
          var destinationOffset = this.elementData_1.length - this.head_1 | 0;
          arrayCopy(tmp11, dest, destinationOffset, 0, tail);
        }
      }
      var tmp_0 = terminateCollectionToArray(this.size_1, dest);
      return isArray(tmp_0) ? tmp_0 : THROW_CCE();
    }
    toArray_jjyjqa_k$() {
      // Inline function 'kotlin.arrayOfNulls' call
      var size = this.size_1;
      var tmp$ret$0 = fillArrayVal(Array(size), null);
      return this.toArray_6cwqme_k$(tmp$ret$0);
    }
    toArray() {
      return this.toArray_jjyjqa_k$();
    }
  }
  class EmptyList {
    constructor() {
      EmptyList_instance = this;
      this.serialVersionUID_1 = new Long(-1478467534, -1720727600);
    }
    equals(other) {
      var tmp;
      if (!(other == null) ? isInterface(other, KtList) : false) {
        tmp = other.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      return 1;
    }
    toString() {
      return '[]';
    }
    get_size_woubt6_k$() {
      return 0;
    }
    isEmpty_y1axqb_k$() {
      return true;
    }
    contains_a7ux40_k$(element) {
      return false;
    }
    contains_aljjnj_k$(element) {
      if (!false)
        return false;
      var tmp;
      if (false) {
        tmp = element;
      } else {
        tmp = THROW_CCE();
      }
      return this.contains_a7ux40_k$(tmp);
    }
    get_c1px32_k$(index) {
      throw IndexOutOfBoundsException.new_kotlin_IndexOutOfBoundsException_ddr8db_k$("Empty list doesn't contain element at index " + index + '.');
    }
    indexOf_31ms1i_k$(element) {
      return -1;
    }
    indexOf_si1fv9_k$(element) {
      if (!false)
        return -1;
      var tmp;
      if (false) {
        tmp = element;
      } else {
        tmp = THROW_CCE();
      }
      return this.indexOf_31ms1i_k$(tmp);
    }
    iterator_jk1svi_k$() {
      return EmptyIterator_instance;
    }
    listIterator_70e65o_k$(index) {
      if (!(index === 0))
        throw IndexOutOfBoundsException.new_kotlin_IndexOutOfBoundsException_ddr8db_k$('Index: ' + index);
      return EmptyIterator_instance;
    }
  }
  class EmptyIterator {
    hasNext_bitz1p_k$() {
      return false;
    }
    hasPrevious_qh0629_k$() {
      return false;
    }
    next_20eer_k$() {
      throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
    }
    previous_l2dfd5_k$() {
      throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
    }
  }
  class ArrayAsCollection {
    constructor(values, isVarargs) {
      this.values_1 = values;
      this.isVarargs_1 = isVarargs;
    }
    get_size_woubt6_k$() {
      return this.values_1.length;
    }
    isEmpty_y1axqb_k$() {
      // Inline function 'kotlin.collections.isEmpty' call
      return this.values_1.length === 0;
    }
    iterator_jk1svi_k$() {
      return arrayIterator(this.values_1);
    }
  }
  class EmptyMap {
    constructor() {
      EmptyMap_instance = this;
      this.serialVersionUID_1 = new Long(-888910638, 1920087921);
    }
    equals(other) {
      var tmp;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp = other.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      return 0;
    }
    toString() {
      return '{}';
    }
    get_size_woubt6_k$() {
      return 0;
    }
    isEmpty_y1axqb_k$() {
      return true;
    }
    containsKey_v2r3nj_k$(key) {
      return false;
    }
    containsKey_aw81wo_k$(key) {
      if (!(key == null ? true : !(key == null)))
        return false;
      return this.containsKey_v2r3nj_k$((key == null ? true : !(key == null)) ? key : THROW_CCE());
    }
    get_eccq09_k$(key) {
      return null;
    }
    get_wei43m_k$(key) {
      if (!(key == null ? true : !(key == null)))
        return null;
      return this.get_eccq09_k$((key == null ? true : !(key == null)) ? key : THROW_CCE());
    }
    get_entries_p20ztl_k$() {
      return EmptySet_getInstance();
    }
  }
  class IntIterator {
    next_20eer_k$() {
      return this.nextInt_ujorgc_k$();
    }
  }
  class EmptySet {
    constructor() {
      EmptySet_instance = this;
      this.serialVersionUID_1 = new Long(1993859828, 793161749);
    }
    equals(other) {
      var tmp;
      if (!(other == null) ? isInterface(other, KtSet) : false) {
        tmp = other.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      return 0;
    }
    toString() {
      return '[]';
    }
    get_size_woubt6_k$() {
      return 0;
    }
    isEmpty_y1axqb_k$() {
      return true;
    }
    containsAll_4yme17_k$(elements) {
      return elements.isEmpty_y1axqb_k$();
    }
    containsAll_bwkf3g_k$(elements) {
      return this.containsAll_4yme17_k$(elements);
    }
    iterator_jk1svi_k$() {
      return EmptyIterator_instance;
    }
  }
  class NaturalOrderComparator {
    compare_ftmrut_k$(a, b) {
      return compareTo(a, b);
    }
    compare(a, b) {
      var tmp = (!(a == null) ? isComparable(a) : false) ? a : THROW_CCE();
      return this.compare_ftmrut_k$(tmp, (!(b == null) ? isComparable(b) : false) ? b : THROW_CCE());
    }
  }
  class Random {
    static new_kotlin_random_Random_3b5oio_k$() {
      Default_getInstance();
      return createThis(this);
    }
    nextInt_ujorgc_k$() {
      return this.nextBits_kty4bl_k$(32);
    }
    nextInt_kn2qxo_k$(until) {
      return this.nextInt_ak696k_k$(0, until);
    }
    nextInt_ak696k_k$(from, until) {
      checkRangeBounds(from, until);
      var n = until - from | 0;
      if (n > 0 || n === -2147483648) {
        var tmp;
        if ((n & (-n | 0)) === n) {
          var bitCount = fastLog2(n);
          tmp = this.nextBits_kty4bl_k$(bitCount);
        } else {
          var v;
          do {
            var bits = this.nextInt_ujorgc_k$() >>> 1 | 0;
            v = bits % n | 0;
          }
           while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
          tmp = v;
        }
        var rnd = tmp;
        return from + rnd | 0;
      } else {
        while (true) {
          var rnd_0 = this.nextInt_ujorgc_k$();
          if (from <= rnd_0 ? rnd_0 < until : false)
            return rnd_0;
        }
      }
    }
    nextLong_njwv0v_k$() {
      var tmp0 = toLong(this.nextInt_ujorgc_k$()).shl_bg8if3_k$(32);
      // Inline function 'kotlin.Long.plus' call
      var other = this.nextInt_ujorgc_k$();
      return tmp0.plus_gdf42y_k$(toLong(other));
    }
    nextLong_6yjhyj_k$(until) {
      return this.nextLong_3mfb8x_k$(new Long(0, 0), until);
    }
    nextLong_3mfb8x_k$(from, until) {
      checkRangeBounds_0(from, until);
      var n = until.minus_eruey4_k$(from);
      if (n.compareTo_222nlo_k$(new Long(0, 0)) > 0) {
        var rnd;
        if (n.and_5hkqyb_k$(n.unaryMinus_6uz0qp_k$()).equals(n)) {
          var nLow = n.toInt_1tsl84_k$();
          var nHigh = n.ushr_z7nmq8_k$(32).toInt_1tsl84_k$();
          var tmp;
          if (!(nLow === 0)) {
            var bitCount = fastLog2(nLow);
            tmp = toLong(this.nextBits_kty4bl_k$(bitCount)).and_5hkqyb_k$(new Long(-1, 0));
          } else if (nHigh === 1) {
            tmp = toLong(this.nextInt_ujorgc_k$()).and_5hkqyb_k$(new Long(-1, 0));
          } else {
            var bitCount_0 = fastLog2(nHigh);
            tmp = toLong(this.nextBits_kty4bl_k$(bitCount_0)).shl_bg8if3_k$(32).plus_gdf42y_k$(toLong(this.nextInt_ujorgc_k$()).and_5hkqyb_k$(new Long(-1, 0)));
          }
          rnd = tmp;
        } else {
          var v;
          $l$1: do {
            $l$0: do {
              var bits = this.nextLong_njwv0v_k$().ushr_z7nmq8_k$(1);
              v = bits.rem_1bnzvu_k$(n);
            }
             while (false);
            var tmp_0 = bits.minus_eruey4_k$(v);
            // Inline function 'kotlin.Long.minus' call
            var tmp$ret$0 = n.minus_eruey4_k$(toLong(1));
          }
           while (tmp_0.plus_gdf42y_k$(tmp$ret$0).compareTo_222nlo_k$(new Long(0, 0)) < 0);
          rnd = v;
        }
        return from.plus_gdf42y_k$(rnd);
      } else {
        while (true) {
          var rnd_0 = this.nextLong_njwv0v_k$();
          if (from.compareTo_222nlo_k$(rnd_0) <= 0 ? rnd_0.compareTo_222nlo_k$(until) < 0 : false)
            return rnd_0;
        }
      }
    }
    nextDouble_s2xvfg_k$() {
      return doubleFromParts(this.nextBits_kty4bl_k$(26), this.nextBits_kty4bl_k$(27));
    }
  }
  class Default extends Random {
    static new_kotlin_random_Random_Default_8g3dj6_k$() {
      Default_instance = null;
      var $this = this.new_kotlin_random_Random_3b5oio_k$();
      Default_instance = $this;
      $this.defaultRandom_1 = defaultPlatformRandom();
      return $this;
    }
    nextBits_kty4bl_k$(bitCount) {
      return this.defaultRandom_1.nextBits_kty4bl_k$(bitCount);
    }
    nextInt_ujorgc_k$() {
      return this.defaultRandom_1.nextInt_ujorgc_k$();
    }
    nextInt_kn2qxo_k$(until) {
      return this.defaultRandom_1.nextInt_kn2qxo_k$(until);
    }
    nextInt_ak696k_k$(from, until) {
      return this.defaultRandom_1.nextInt_ak696k_k$(from, until);
    }
    nextLong_njwv0v_k$() {
      return this.defaultRandom_1.nextLong_njwv0v_k$();
    }
    nextLong_6yjhyj_k$(until) {
      return this.defaultRandom_1.nextLong_6yjhyj_k$(until);
    }
    nextLong_3mfb8x_k$(from, until) {
      return this.defaultRandom_1.nextLong_3mfb8x_k$(from, until);
    }
    nextDouble_s2xvfg_k$() {
      return this.defaultRandom_1.nextDouble_s2xvfg_k$();
    }
  }
  class Companion_6 {
    constructor() {
      Companion_instance_6 = this;
      this.serialVersionUID_1 = new Long(0, 0);
    }
  }
  class XorWowRandom extends Random {
    static new_kotlin_random_XorWowRandom_rvl4kk_k$(x, y, z, w, v, addend) {
      Companion_getInstance_6();
      var $this = this.new_kotlin_random_Random_3b5oio_k$();
      $this.x_1 = x;
      $this.y_1 = y;
      $this.z_1 = z;
      $this.w_1 = w;
      $this.v_1 = v;
      $this.addend_1 = addend;
      // Inline function 'kotlin.require' call
      if (!!(($this.x_1 | $this.y_1 | $this.z_1 | $this.w_1 | $this.v_1) === 0)) {
        // Inline function 'kotlin.random.XorWowRandom.<anonymous>' call
        var message = 'Initial state must have at least one non-zero element.';
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
      }
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < 64)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'kotlin.random.XorWowRandom.<anonymous>' call
          $this.nextInt_ujorgc_k$();
        }
         while (inductionVariable < 64);
      return $this;
    }
    static new_kotlin_random_XorWowRandom_ms64yk_k$(seed1, seed2) {
      Companion_getInstance_6();
      return this.new_kotlin_random_XorWowRandom_rvl4kk_k$(seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
    }
    nextInt_ujorgc_k$() {
      var t = this.x_1;
      t = t ^ (t >>> 2 | 0);
      this.x_1 = this.y_1;
      this.y_1 = this.z_1;
      this.z_1 = this.w_1;
      var v0 = this.v_1;
      this.w_1 = v0;
      t = t ^ t << 1 ^ v0 ^ v0 << 4;
      this.v_1 = t;
      this.addend_1 = this.addend_1 + 362437 | 0;
      return t + this.addend_1 | 0;
    }
    nextBits_kty4bl_k$(bitCount) {
      return takeUpperBits(this.nextInt_ujorgc_k$(), bitCount);
    }
  }
  class Companion_7 {
    constructor() {
      Companion_instance_7 = this;
      this.EMPTY_1 = new IntRange(1, 0);
    }
  }
  class IntProgression {
    constructor(start, endInclusive, step) {
      if (step === 0)
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Step must be non-zero.');
      if (step === -2147483648)
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
      this.first_1 = start;
      this.last_1 = getProgressionLastElement(start, endInclusive, step);
      this.step_1 = step;
    }
    iterator_jk1svi_k$() {
      return new IntProgressionIterator(this.first_1, this.last_1, this.step_1);
    }
    isEmpty_y1axqb_k$() {
      return this.step_1 > 0 ? this.first_1 > this.last_1 : this.first_1 < this.last_1;
    }
    equals(other) {
      var tmp;
      if (other instanceof IntProgression) {
        tmp = this.isEmpty_y1axqb_k$() && other.isEmpty_y1axqb_k$() || (this.first_1 === other.first_1 && this.last_1 === other.last_1 && this.step_1 === other.step_1);
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      return this.isEmpty_y1axqb_k$() ? -1 : imul(31, imul(31, this.first_1) + this.last_1 | 0) + this.step_1 | 0;
    }
    toString() {
      return this.step_1 > 0 ? '' + this.first_1 + '..' + this.last_1 + ' step ' + this.step_1 : '' + this.first_1 + ' downTo ' + this.last_1 + ' step ' + (-this.step_1 | 0);
    }
  }
  class IntRange extends IntProgression {
    constructor(start, endInclusive) {
      Companion_getInstance_7();
      super(start, endInclusive, 1);
    }
    get_start_iypx6h_k$() {
      return this.first_1;
    }
    get_endInclusive_r07xpi_k$() {
      return this.last_1;
    }
    isEmpty_y1axqb_k$() {
      return this.first_1 > this.last_1;
    }
    equals(other) {
      var tmp;
      if (other instanceof IntRange) {
        tmp = this.isEmpty_y1axqb_k$() && other.isEmpty_y1axqb_k$() || (this.first_1 === other.first_1 && this.last_1 === other.last_1);
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      return this.isEmpty_y1axqb_k$() ? -1 : imul(31, this.first_1) + this.last_1 | 0;
    }
    toString() {
      return '' + this.first_1 + '..' + this.last_1;
    }
  }
  class IntProgressionIterator extends IntIterator {
    constructor(first, last, step) {
      super();
      this.step_1 = step;
      this.finalElement_1 = last;
      this.hasNext_1 = this.step_1 > 0 ? first <= last : first >= last;
      this.next_1 = this.hasNext_1 ? first : this.finalElement_1;
    }
    hasNext_bitz1p_k$() {
      return this.hasNext_1;
    }
    nextInt_ujorgc_k$() {
      var value = this.next_1;
      if (value === this.finalElement_1) {
        if (!this.hasNext_1)
          throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
        this.hasNext_1 = false;
      } else {
        this.next_1 = this.next_1 + this.step_1 | 0;
      }
      return value;
    }
  }
  class Companion_8 {
    fromClosedRange_y6bqsv_k$(rangeStart, rangeEnd, step) {
      return new IntProgression(rangeStart, rangeEnd, step);
    }
  }
  class DelimitedRangesSequence$iterator$1 {
    constructor(this$0) {
      this.this$0__1 = this$0;
      this.nextState_1 = -1;
      this.currentStartIndex_1 = coerceIn_0(this$0.startIndex_1, 0, charSequenceLength(this$0.input_1));
      this.nextSearchIndex_1 = this.currentStartIndex_1;
      this.nextItem_1 = null;
      this.counter_1 = 0;
    }
    next_20eer_k$() {
      if (this.nextState_1 === -1) {
        calcNext(this);
      }
      if (this.nextState_1 === 0)
        throw NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$();
      var tmp = this.nextItem_1;
      var result = tmp instanceof IntRange ? tmp : THROW_CCE();
      this.nextItem_1 = null;
      this.nextState_1 = -1;
      return result;
    }
    hasNext_bitz1p_k$() {
      if (this.nextState_1 === -1) {
        calcNext(this);
      }
      return this.nextState_1 === 1;
    }
  }
  class DelimitedRangesSequence {
    constructor(input, startIndex, limit, getNextMatch) {
      this.input_1 = input;
      this.startIndex_1 = startIndex;
      this.limit_1 = limit;
      this.getNextMatch_1 = getNextMatch;
    }
    iterator_jk1svi_k$() {
      return new DelimitedRangesSequence$iterator$1(this);
    }
  }
  class UnsafeLazyImpl {
    constructor(initializer) {
      this.initializer_1 = initializer;
      this._value_1 = UNINITIALIZED_VALUE_instance;
    }
    get_value_j01efc_k$() {
      if (this._value_1 === UNINITIALIZED_VALUE_instance) {
        this._value_1 = ensureNotNull(this.initializer_1)();
        this.initializer_1 = null;
      }
      var tmp = this._value_1;
      return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
    }
    isInitialized_2wsk3a_k$() {
      return !(this._value_1 === UNINITIALIZED_VALUE_instance);
    }
    toString() {
      return this.isInitialized_2wsk3a_k$() ? toString_0(this.get_value_j01efc_k$()) : 'Lazy value not initialized yet.';
    }
  }
  class UNINITIALIZED_VALUE {}
  class Pair {
    constructor(first, second) {
      this.first_1 = first;
      this.second_1 = second;
    }
    toString() {
      return '(' + toString_0(this.first_1) + ', ' + toString_0(this.second_1) + ')';
    }
    component1_7eebsc_k$() {
      return this.first_1;
    }
    component2_7eebsb_k$() {
      return this.second_1;
    }
    hashCode() {
      var result = this.first_1 == null ? 0 : hashCode(this.first_1);
      result = imul(result, 31) + (this.second_1 == null ? 0 : hashCode(this.second_1)) | 0;
      return result;
    }
    equals(other) {
      if (this === other)
        return true;
      if (!(other instanceof Pair))
        return false;
      var tmp0_other_with_cast = other instanceof Pair ? other : THROW_CCE();
      if (!equals(this.first_1, tmp0_other_with_cast.first_1))
        return false;
      if (!equals(this.second_1, tmp0_other_with_cast.second_1))
        return false;
      return true;
    }
  }
  class Triple {
    constructor(first, second, third) {
      this.first_1 = first;
      this.second_1 = second;
      this.third_1 = third;
    }
    toString() {
      return '(' + toString_0(this.first_1) + ', ' + toString_0(this.second_1) + ', ' + toString_0(this.third_1) + ')';
    }
    component1_7eebsc_k$() {
      return this.first_1;
    }
    component2_7eebsb_k$() {
      return this.second_1;
    }
    component3_7eebsa_k$() {
      return this.third_1;
    }
    hashCode() {
      var result = this.first_1 == null ? 0 : hashCode(this.first_1);
      result = imul(result, 31) + (this.second_1 == null ? 0 : hashCode(this.second_1)) | 0;
      result = imul(result, 31) + (this.third_1 == null ? 0 : hashCode(this.third_1)) | 0;
      return result;
    }
    equals(other) {
      if (this === other)
        return true;
      if (!(other instanceof Triple))
        return false;
      var tmp0_other_with_cast = other instanceof Triple ? other : THROW_CCE();
      if (!equals(this.first_1, tmp0_other_with_cast.first_1))
        return false;
      if (!equals(this.second_1, tmp0_other_with_cast.second_1))
        return false;
      if (!equals(this.third_1, tmp0_other_with_cast.third_1))
        return false;
      return true;
    }
  }
  class Knopf {
    constructor(form, aktion) {
      this.form_1 = form;
      this.aktion_1 = aktion;
    }
  }
  class MalApp {
    constructor(host) {
      this.host_1 = host;
      this.bild_1 = new Malbild();
      this.werkzeug_1 = 0;
      this.stempelArt_1 = 0;
      this.stempelNr_1 = 0;
      this.farbIndex_1 = 1;
      this.eigeneFarbe_1 = c(16732067);
      this.dicke_1 = 1;
      this.muster_1 = 0;
      this.spiegel_1 = 0;
      this.reiter_1 = 1;
      this.sprechen_1 = true;
      this.geraeusche_1 = true;
      this.tempo_1 = 1;
      this.overlay_1 = 0;
      this.auswahl_1 = new Long(-1, -1);
      this.modus_1 = 0;
      this.stickerSeite_1 = 0;
      this.wiese_1 = new Spielwiese(this);
      this.leistenOrte_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
      this.bewegungAn_1 = true;
      this.blaseTitel_1 = 'Hallo!';
      this.blaseText_1 = 'Ich bin Kleks. Such dir eine Farbe aus!';
      this.blaseFarbe_1 = get_AKZENT();
      this.knoepfe_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      this.overlayKnoepfe_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      this.overlayFlaeche_1 = Double_1.new_fx_awt_geom_Rectangle2D_Double_41r8sj_k$();
      this.stempelAktiv_1 = false;
      this.sx_1 = 0.0;
      this.sy_1 = 0.0;
      this.sgr_1 = 0.0;
      this.mausX_1 = NaN;
      this.mausY_1 = NaN;
      this.striche_1 = 0;
      this.kleksBis_1 = new Long(0, 0);
      this.handModus_1 = 0;
      this.gezogen_1 = false;
      this.druckX_1 = 0.0;
      this.druckY_1 = 0.0;
      this.startX_1 = 0.0;
      this.startY_1 = 0.0;
      this.startWinkel_1 = 0.0;
      this.startGroesse_1 = 0.0;
      this.startA_1 = 0.0;
      this.startD_1 = 1.0;
      this.wackelt_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
      this.blinzelAb_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
      this.augenZu_1 = HashSet.new_kotlin_collections_HashSet_ovxcsm_k$();
      this.galerie_1 = emptyList();
      this.daumenLaedt_1 = HashSet.new_kotlin_collections_HashSet_ovxcsm_k$();
      this.updateStand_1 = '';
      this.updateNeu_1 = null;
      this.updateLaeuft_1 = false;
      this.loeschenBestaetigen_1 = false;
      this.druckBild_1 = null;
      this.bon_1 = null;
      this.bonAnsicht_1 = null;
      this.druckGross_1 = true;
      this.druckStand_1 = '';
      this.druckFehler_1 = false;
      this.druckLaeuft_1 = false;
      this.seite_1 = 0;
      this.daumen_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
      var tmp = this;
      // Inline function 'kotlin.arrayOfNulls' call
      var size = get_WELTEN().get_size_woubt6_k$();
      tmp.weltDaumen_1 = fillArrayVal(Array(size), null);
      this.frageA_1 = 7;
      this.frageB_1 = 8;
      this.antworten_1 = listOf_0([15, 14, 17]);
      var tmp_0 = this;
      tmp_0.spruehTimer_1 = new Uhr(30, MalApp$spruehTimer$lambda(this));
      var tmp_1 = this;
      tmp_1.kleksTimer_1 = new Uhr(70, MalApp$kleksTimer$lambda(this));
      var tmp_2 = this;
      tmp_2.lebenTimer_1 = new Uhr(50, MalApp$lebenTimer$lambda(this));
      this.letzterTick_1 = new Long(0, 0);
      var tmp_3 = this;
      tmp_3.spielTimer_1 = new Uhr(33, MalApp$spielTimer$lambda(this));
      this.wiese_1.ladeStand_ax6knk_k$();
      this.sprechen_1 = !(Speicher_getInstance().wert_zdijmy_k$('sprechen') === 'aus');
      this.geraeusche_1 = !(Speicher_getInstance().wert_zdijmy_k$('geraeusche') === 'aus');
      this.bewegungAn_1 = !(Speicher_getInstance().wert_zdijmy_k$('bewegung') === 'aus');
      var tmp_4 = this;
      var tmp0_safe_receiver = Speicher_getInstance().wert_zdijmy_k$('tempo');
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toIntOrNull(tmp0_safe_receiver);
      tmp_4.tempo_1 = coerceIn_0(tmp1_elvis_lhs == null ? 1 : tmp1_elvis_lhs, 0, 2);
      Klang_getInstance().an_1 = this.geraeusche_1;
      Sprecher_instance.tempo_1 = this.tempo_1;
      if (Plattform_getInstance().kannUpdate_1) {
        var tmp_5 = Plattform_getInstance();
        tmp_5.sucheUpdate_t7zvjn_k$(MalApp$lambda(this));
      }
      this.breit_1 = false;
      this.bx0__1 = 232;
      this.by0__1 = 100;
      this.bm_1 = 1.0;
      this.randL_1 = 0.0;
      this.randR_1 = 1600;
      this.seitenMass_1 = 1.0;
      this.teilAn_1 = false;
      this.teilX_1 = 0.0;
      this.teilY_1 = 0.0;
      this.teilMass_1 = 1.0;
      this.teilQx_1 = 0.0;
      this.teilQy_1 = 0.0;
    }
    get_aktuelleFarbe_w4s9y_k$() {
      return this.farbIndex_1 < get_PALETTE().get_size_woubt6_k$() ? get_PALETTE().get_c1px32_k$(this.farbIndex_1).farbe_1 : this.eigeneFarbe_1;
    }
    abbrechen_gbvwz2_k$() {
      this.overlay_1 = 0;
      this.auswahl_1 = new Long(-1, -1);
      this.host_1.neuZeichnen_2f2kta_k$();
    }
    starteLeben_hswx7j_k$() {
      return this.lebenTimer_1.start_fyv442_k$();
    }
    betreteSpiele_ag4gsp_k$() {
      if (this.bild_1.get_maltGerade_e2smfn_k$()) {
        this.spruehTimer_1.stop_pnug4y_k$();
        this.bild_1.strichEnde_xi3z49_k$();
      }
      this.stempelAktiv_1 = false;
      this.handModus_1 = 0;
      this.auswahl_1 = new Long(-1, -1);
      this.modus_1 = 1;
      this.letzterTick_1 = jetztMs();
      this.spielTimer_1.start_fyv442_k$();
      this.wiese_1.betreten_ls8gqf_k$();
    }
    verlasseSpiele_eqyu27_k$() {
      this.modus_1 = 0;
      this.spielTimer_1.stop_pnug4y_k$();
      this.sag$default_1sotp3_k$('Malen', "Weiter geht's mit deinem Bild.");
    }
    blattX_6cd891_k$(bx) {
      return this.bx0__1 + bx * this.bm_1;
    }
    blattY_njz7to_k$(by) {
      return this.by0__1 + by * this.bm_1;
    }
    zuX_qwmkt3_k$(px) {
      return (px - ox(this)) / faktor(this);
    }
    zuY_e8513c_k$(py) {
      return (py - oy(this)) / faktor(this);
    }
    fensterX_qrndf9_k$(x) {
      return ox(this) + x * faktor(this);
    }
    fensterY_ed48h6_k$(y) {
      return oy(this) + y * faktor(this);
    }
    sag_7pp3ev_k$(titel, text, farbe, pause) {
      this.blaseTitel_1 = titel;
      this.blaseText_1 = text;
      this.blaseFarbe_1 = farbe;
      if (this.sprechen_1) {
        var t = contains_0('.!?', last_1(titel)) ? titel : titel + '.';
        Sprecher_instance.sag_ysj83_k$(t + ' ' + text, pause);
      }
      var tmp = this;
      // Inline function 'kotlin.Long.plus' call
      tmp.kleksBis_1 = jetztMs().plus_gdf42y_k$(toLong(1500)).plus_gdf42y_k$(pause);
      this.kleksTimer_1.start_fyv442_k$();
      this.host_1.neuZeichnen_2f2kta_k$();
    }
    sag$default_1sotp3_k$(titel, text, farbe, pause, $super) {
      farbe = farbe === VOID ? get_AKZENT() : farbe;
      pause = pause === VOID ? new Long(0, 0) : pause;
      var tmp;
      if ($super === VOID) {
        this.sag_7pp3ev_k$(titel, text, farbe, pause);
        tmp = Unit_instance;
      } else {
        tmp = $super.sag_7pp3ev_k$.call(this, titel, text, farbe, pause);
      }
      return tmp;
    }
    begruessen_hpb9l_k$() {
      return this.sag$default_1sotp3_k$('Hallo!', 'Ich bin Kleks. Such dir eine Farbe aus und mal los!');
    }
    get_fensterMass_47lpmg_k$() {
      return this.breit_1 ? 1.28 : 1.0;
    }
    druck_pvy4qn_k$(x, y) {
      if (!(this.overlay_1 === 0)) {
        var fx = 800 + (x - 800) / this.get_fensterMass_47lpmg_k$();
        var fy = 480 + (y - 480) / this.get_fensterMass_47lpmg_k$();
        var k = treffer(this, this.overlayKnoepfe_1, fx, fy);
        if (!(k == null)) {
          druecke(this, k);
        } else if (!this.overlayFlaeche_1.contains_ow57vj_k$(fx, fy))
          this.overlay_1 = 0;
        this.host_1.neuZeichnen_2f2kta_k$();
        return Unit_instance;
      }
      var k_0 = treffer(this, this.knoepfe_1, x, y);
      if (!(k_0 == null)) {
        druecke(this, k_0);
        this.host_1.neuZeichnen_2f2kta_k$();
        return Unit_instance;
      }
      if (this.modus_1 === 1) {
        this.wiese_1.druck_pvy4qn_k$(x, y);
        this.host_1.neuZeichnen_2f2kta_k$();
        return Unit_instance;
      }
      if (!imBlatt(this, x, y))
        return Unit_instance;
      var bx = (x - this.bx0__1) / this.bm_1;
      var by = (y - this.by0__1) / this.bm_1;
      if (!(this.stempelArt_1 === 0)) {
        this.stempelAktiv_1 = true;
        this.sx_1 = bx;
        this.sy_1 = by;
        this.sgr_1 = stempelGroesse(this);
      } else if (this.werkzeug_1 === 11) {
        handDruck(this, bx, by);
      } else if (this.werkzeug_1 === 7) {
        if (this.bild_1.fuellen_ohkn11_k$(bx, by, this.get_aktuelleFarbe_w4s9y_k$())) {
          Klang_getInstance().plop_fm1lvx_k$();
          nachDemMalen(this);
        }
      } else {
        this.bild_1.strichStart_nk4zd7_k$(this.werkzeug_1, bx, by, this.get_aktuelleFarbe_w4s9y_k$(), get_DICKEN().get_c1px32_k$(this.dicke_1), this.muster_1, this.spiegel_1);
        if (this.werkzeug_1 === 4) {
          this.spruehTimer_1.start_fyv442_k$();
        }
      }
      neuMalen$default(this);
    }
    zieh_bu9im6_k$(x, y) {
      if (this.modus_1 === 1) {
        this.wiese_1.zieh_bu9im6_k$(x, y);
        this.host_1.neuZeichnen_2f2kta_k$();
        return Unit_instance;
      }
      var bx = (x - this.bx0__1) / this.bm_1;
      var by = (y - this.by0__1) / this.bm_1;
      this.mausX_1 = bx;
      this.mausY_1 = by;
      if (this.stempelAktiv_1) {
        var tmp0 = bx - this.sx_1;
        // Inline function 'kotlin.math.hypot' call
        var y_0 = by - this.sy_1;
        var d = hypot(tmp0, y_0);
        var tmp = this;
        var tmp_0;
        if (d > 14) {
          // Inline function 'kotlin.math.max' call
          var b = d * 2.4;
          tmp_0 = Math.max(60.0, b);
        } else {
          tmp_0 = stempelGroesse(this);
        }
        tmp.sgr_1 = tmp_0;
        neuMalen$default(this);
      } else if (!(this.handModus_1 === 0)) {
        handZieh(this, bx, by);
      } else if (this.bild_1.get_maltGerade_e2smfn_k$()) {
        neuMalen_0(this, this.bild_1.strichWeiter_1mm77h_k$(bx, by));
      }
    }
    los_ccy7wg_k$() {
      if (this.modus_1 === 1) {
        this.wiese_1.los_ccy7wg_k$();
        this.host_1.neuZeichnen_2f2kta_k$();
        return Unit_instance;
      }
      if (this.stempelAktiv_1) {
        this.stempelAktiv_1 = false;
        var f = this.bild_1.neueFigur_byblbc_k$(this.stempelArt_1, this.stempelNr_1, this.sx_1, this.sy_1, this.sgr_1, this.get_aktuelleFarbe_w4s9y_k$());
        var tmp0 = this.wackelt_1;
        var tmp1 = f.id_1;
        // Inline function 'kotlin.collections.set' call
        var value = jetztMs();
        tmp0.put_4fpzoq_k$(tmp1, value);
        if (f.art_1 === 2) {
          Klang_getInstance().tier_morhwm_k$(f.nr_1);
        } else {
          Klang_getInstance().glitzer_dmx3i1_k$();
        }
        nachDemMalen(this);
      } else if (!(this.handModus_1 === 0)) {
        var f_0 = this.bild_1.figur_kz4ghp_k$(this.auswahl_1);
        if (this.handModus_1 === 1 && !this.gezogen_1 && !(f_0 == null)) {
          figurMeldetSich(this, f_0);
        }
        this.handModus_1 = 0;
      } else if (this.bild_1.get_maltGerade_e2smfn_k$()) {
        this.spruehTimer_1.stop_pnug4y_k$();
        this.bild_1.strichEnde_xi3z49_k$();
        nachDemMalen(this);
      } else
        return Unit_instance;
      neuMalen$default(this);
    }
    bewegt_upzq8i_k$(x, y) {
      if (this.modus_1 === 1)
        return Unit_instance;
      var altX = this.mausX_1;
      var altY = this.mausY_1;
      if (imBlatt(this, x, y) && this.overlay_1 === 0) {
        this.mausX_1 = (x - this.bx0__1) / this.bm_1;
        this.mausY_1 = (y - this.by0__1) / this.bm_1;
      } else {
        this.mausX_1 = NaN;
        this.mausY_1 = NaN;
      }
      var r = ringRadius(this) + 6;
      if (!isNaN_0(altX)) {
        neuMalen(this, Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(altX - r, altY - r, r * 2, r * 2));
      }
      if (!isNaN_0(this.mausX_1)) {
        neuMalen(this, Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(this.mausX_1 - r, this.mausY_1 - r, r * 2, r * 2));
      }
    }
    speichereBild_uzxuw1_k$(b, vorsilbe) {
      return Speicher_getInstance().speichere_nhb3by_k$(b, vorsilbe);
    }
    speichereBild$default_dg8hh6_k$(b, vorsilbe, $super) {
      vorsilbe = vorsilbe === VOID ? 'Bild' : vorsilbe;
      return $super === VOID ? this.speichereBild_uzxuw1_k$(b, vorsilbe) : $super.speichereBild_uzxuw1_k$.call(this, b, vorsilbe);
    }
    ausmalen_tcu8uu_k$(zeichner) {
      if (this.bild_1.geaendert_1) {
        speichereDatei(this);
      }
      this.bild_1.leeren_zi3lq9_k$();
      if (!(this.bild_1.welt_1 === 0)) {
        this.bild_1.setzeWelt_bzi8nv_k$(0);
      }
      this.bild_1.maleAufPapier_cgxlus_k$(zeichner);
      this.modus_1 = 0;
      this.spielTimer_1.stop_pnug4y_k$();
      this.werkzeug_1 = 7;
      this.stempelArt_1 = 0;
      this.auswahl_1 = new Long(-1, -1);
      this.sag$default_1sotp3_k$('Ausmalen', 'Mit dem F\xFClleimer wird dein Bild bunt.');
    }
    speichern_1549hx_k$() {
      if (speichereDatei(this)) {
        Klang_getInstance().ding_oqffam_k$();
        this.sag$default_1sotp3_k$('Gespeichert!', 'Dein Bild liegt jetzt bei Meine Bilder.');
      } else {
        this.sag$default_1sotp3_k$('Oh nein!', 'Das Speichern hat nicht geklappt.');
      }
    }
    neuesBlatt_4obuhx_k$() {
      var aufgehoben = this.bild_1.geaendert_1 && speichereDatei(this);
      this.bild_1.leeren_zi3lq9_k$();
      this.bild_1.geaendert_1 = false;
      this.auswahl_1 = new Long(-1, -1);
      Klang_getInstance().wusch_yp0qsq_k$();
      this.sag$default_1sotp3_k$('Neues Blatt!', aufgehoben ? 'Dein altes Bild habe ich aufgehoben.' : 'Was malst du jetzt?');
    }
    zurueck_foixfl_k$() {
      if (this.bild_1.rueckgaengig_v1pfig_k$()) {
        this.sag$default_1sotp3_k$('Zur\xFCck!', 'Einen Schritt zur\xFCck.');
      } else {
        this.sag$default_1sotp3_k$('Zur\xFCck', 'Hier gibt es nichts mehr zum Zur\xFCcknehmen.');
      }
    }
    vor_wc7v1z_k$() {
      if (this.bild_1.wiederholen_9mgf80_k$()) {
        this.sag$default_1sotp3_k$('Vor!', 'Da ist es wieder.');
      } else {
        this.sag$default_1sotp3_k$('Vor', 'Weiter vor geht es nicht.');
      }
    }
    drucken_s21zs_k$() {
      if (this.bild_1.get_maltGerade_e2smfn_k$()) {
        this.spruehTimer_1.stop_pnug4y_k$();
        this.bild_1.strichEnde_xi3z49_k$();
      }
      this.auswahl_1 = new Long(-1, -1);
      if (!this.druckLaeuft_1)
        this.druckStand_1 = '';
      this.druckBild_1 = this.bild_1.flach_1m21hc_k$();
      neueVorschau(this);
      this.overlay_1 = 5;
      this.sag$default_1sotp3_k$('Drucken', 'Wie gro\xDF soll dein Bild werden?');
    }
    sichereBeiPause_6tqxyb_k$() {
      if (this.bild_1.get_maltGerade_e2smfn_k$()) {
        this.spruehTimer_1.stop_pnug4y_k$();
        this.bild_1.strichEnde_xi3z49_k$();
      }
      if (this.bild_1.geaendert_1) {
        speichereDatei(this);
      }
    }
    vollbild_w5vs88_k$() {
      return Plattform_getInstance().vollbild_w5vs88_k$();
    }
    beenden_8j4qkx_k$() {
      if (this.bild_1.geaendert_1) {
        speichereDatei(this);
      }
      Sprecher_instance.stop_pnug4y_k$();
      Plattform_getInstance().beenden_8j4qkx_k$();
    }
    zeichne_vhsrt_k$(g2, ausschnitt) {
      schoen(g2);
      ordne(this);
      var nurBlatt = this.modus_1 === 0 && this.overlay_1 === 0 && !(ausschnitt == null) && blattImFenster(this).contains_smxbya_k$(ausschnitt);
      if (!nurBlatt) {
        g2.set_color_rdzxj6_k$(get_PAPIER());
        g2.fillRect_j7kpmf_k$(0, 0, this.host_1.get_breite_bkmc8e_k$(), this.host_1.get_hoehe_isl2fm_k$());
      }
      g2.translate_cys4vy_k$(ox(this), oy(this));
      g2.scale_sr20cm_k$(faktor(this), faktor(this));
      if (this.modus_1 === 1) {
        this.knoepfe_1.clear_j9egeb_k$();
        obereLeiste(this, g2);
        this.wiese_1.male_r79lvq_k$(g2);
        malfreund(this, g2);
        if (this.breit_1) {
          randKnoepfe(this, g2);
        }
      } else if (!nurBlatt) {
        this.knoepfe_1.clear_j9egeb_k$();
        if (this.breit_1) {
          maleBreit(this, g2);
        } else {
          obereLeiste(this, g2);
          werkzeugLeiste(this, g2);
          vorlagen(this, g2);
          farbpalette(this, g2);
          malfreund(this, g2);
          karte(g2, 232, 100, 1116, 700, 26);
        }
      }
      if (this.modus_1 === 0) {
        blatt(this, g2);
      }
      if (!(this.overlay_1 === 0)) {
        this.overlayKnoepfe_1.clear_j9egeb_k$();
        var lage = g2.get_transform_px941v_k$();
        if (this.breit_1) {
          g2.translate_cys4vy_k$(1600 / 2.0, 960 / 2.0);
          g2.scale_sr20cm_k$(this.get_fensterMass_47lpmg_k$(), this.get_fensterMass_47lpmg_k$());
          g2.translate_cys4vy_k$(-1600 / 2.0, -960 / 2.0);
        }
        maleOverlay(this, g2);
        g2.set_transform_jqh5mt_k$(lage);
      }
    }
    knopf_azykd7_k$(form, aktion) {
      if (!this.teilAn_1) {
        this.knoepfe_1.add_utx5q5_k$(new Knopf(form, aktion));
        return Unit_instance;
      }
      var lage = Companion_instance_14.getTranslateInstance_5kljnx_k$(this.teilX_1, this.teilY_1);
      lage.scale_sr20cm_k$(this.teilMass_1, this.teilMass_1);
      lage.translate_cys4vy_k$(-this.teilQx_1, -this.teilQy_1);
      this.knoepfe_1.add_utx5q5_k$(new Knopf(lage.createTransformedShape_yts5ur_k$(form), aktion));
    }
  }
  class Bon {
    constructor(breite, hoehe, punkte) {
      this.breite_1 = breite;
      this.hoehe_1 = hoehe;
      this.punkte_1 = punkte;
    }
  }
  class Companion_9 {
    constructor() {
      Companion_instance_9 = this;
      this.WHITE_1 = new Color(255, 255, 255);
      this.BLACK_1 = new Color(0, 0, 0);
      this.RED_1 = new Color(255, 0, 0);
    }
    getHSBColor_j1i5yi_k$(h, s, b) {
      if (s === 0.0) {
        var v = numberToInt(b * 255 + 0.5);
        return new Color(v, v, v);
      }
      // Inline function 'kotlin.math.floor' call
      var hh = (h - Math.floor(h)) * 6.0;
      // Inline function 'kotlin.math.floor' call
      var f = hh - Math.floor(hh);
      var p = b * (1 - s);
      var q = b * (1 - s * f);
      var t = b * (1 - s * (1 - f));
      var _destruct__k2r9zo;
      switch (numberToInt(hh)) {
        case 0:
          _destruct__k2r9zo = new Triple(b, t, p);
          break;
        case 1:
          _destruct__k2r9zo = new Triple(q, b, p);
          break;
        case 2:
          _destruct__k2r9zo = new Triple(p, b, t);
          break;
        case 3:
          _destruct__k2r9zo = new Triple(p, q, b);
          break;
        case 4:
          _destruct__k2r9zo = new Triple(t, p, b);
          break;
        default:
          _destruct__k2r9zo = new Triple(b, p, q);
          break;
      }
      var r = _destruct__k2r9zo.component1_7eebsc_k$();
      var g = _destruct__k2r9zo.component2_7eebsb_k$();
      var bl = _destruct__k2r9zo.component3_7eebsa_k$();
      return new Color(numberToInt(r * 255 + 0.5), numberToInt(g * 255 + 0.5), numberToInt(bl * 255 + 0.5));
    }
  }
  class Color {
    constructor(red, green, blue, alpha) {
      Companion_getInstance_9();
      alpha = alpha === VOID ? 255 : alpha;
      this.red_1 = red;
      this.green_1 = green;
      this.blue_1 = blue;
      this.alpha_1 = alpha;
      this.css_1 = this.alpha_1 >= 255 ? 'rgb(' + this.red_1 + ',' + this.green_1 + ',' + this.blue_1 + ')' : 'rgba(' + this.red_1 + ',' + this.green_1 + ',' + this.blue_1 + ',' + this.alpha_1 / 255.0 + ')';
    }
    get_rgb_18ix0c_k$() {
      return this.alpha_1 << 24 | this.red_1 << 16 | this.green_1 << 8 | this.blue_1;
    }
  }
  class GradientPaint {
    constructor(x1, y1, c1, x2, y2, c2) {
      this.x1__1 = x1;
      this.y1__1 = y1;
      this.c1__1 = c1;
      this.x2__1 = x2;
      this.y2__1 = y2;
      this.c2__1 = c2;
    }
  }
  class LinearGradientPaint {
    constructor(x1, y1, x2, y2, anteile, farben) {
      this.x1__1 = x1;
      this.y1__1 = y1;
      this.x2__1 = x2;
      this.y2__1 = y2;
      this.anteile_1 = anteile;
      this.farben_1 = farben;
    }
  }
  class Companion_10 {
    constructor() {
      this.PLAIN_1 = 0;
      this.BOLD_1 = 1;
      this.SANS_SERIF_1 = 'SansSerif';
    }
  }
  class Font {
    constructor(name, style, size) {
      this.name_1 = name;
      this.style_1 = style;
      this.size_1 = size;
    }
    get_css_35f29i_k$() {
      return (this.style_1 === 1 ? 'bold ' : '') + this.size_1 + 'px ' + (this.name_1 === 'SansSerif' ? 'sans-serif' : '"' + this.name_1 + '", sans-serif');
    }
  }
  class FontMetrics {
    constructor(g) {
      this.g_1 = g;
    }
    stringWidth_pcg751_k$(s) {
      return this.g_1.textBreite_92uybc_k$(s);
    }
  }
  class Companion_11 {
    constructor() {
      Companion_instance_11 = this;
      this.SrcOver_1 = new AlphaComposite(0, 1.0);
      this.Clear_1 = new AlphaComposite(1, 1.0);
      this.DstIn_1 = new AlphaComposite(2, 1.0);
    }
  }
  class AlphaComposite {
    constructor(regel, alpha) {
      Companion_getInstance_11();
      this.regel_1 = regel;
      this.alpha_1 = alpha;
    }
    derive_mv4q29_k$(a) {
      return new AlphaComposite(this.regel_1, a);
    }
  }
  class Rectangle {
    constructor(x, y, width, height) {
      this.x_1 = x;
      this.y_1 = y;
      this.width_1 = width;
      this.height_1 = height;
    }
    get_isEmpty_zauvru_k$() {
      return this.width_1 <= 0 || this.height_1 <= 0;
    }
    contains_smxbya_k$(r) {
      return !r.get_isEmpty_zauvru_k$() && r.x_1 >= this.x_1 && r.y_1 >= this.y_1 && (r.x_1 + r.width_1 | 0) <= (this.x_1 + this.width_1 | 0) && (r.y_1 + r.height_1 | 0) <= (this.y_1 + this.height_1 | 0);
    }
    intersection_u9tx3o_k$(r) {
      var tmp0 = this.x_1;
      // Inline function 'kotlin.math.max' call
      var b = r.x_1;
      var l = Math.max(tmp0, b);
      var tmp2 = this.y_1;
      // Inline function 'kotlin.math.max' call
      var b_0 = r.y_1;
      var o = Math.max(tmp2, b_0);
      var tmp4 = this.x_1 + this.width_1 | 0;
      // Inline function 'kotlin.math.min' call
      var b_1 = r.x_1 + r.width_1 | 0;
      var re = Math.min(tmp4, b_1);
      var tmp6 = this.y_1 + this.height_1 | 0;
      // Inline function 'kotlin.math.min' call
      var b_2 = r.y_1 + r.height_1 | 0;
      var u = Math.min(tmp6, b_2);
      return new Rectangle(l, o, re - l | 0, u - o | 0);
    }
  }
  class Companion_12 {
    constructor() {
      this.CAP_BUTT_1 = 0;
      this.CAP_ROUND_1 = 1;
      this.CAP_SQUARE_1 = 2;
      this.JOIN_MITER_1 = 0;
      this.JOIN_ROUND_1 = 1;
      this.JOIN_BEVEL_1 = 2;
    }
  }
  class BasicStroke {
    constructor(lineWidth, cap, join, miter, dash, phase) {
      cap = cap === VOID ? 2 : cap;
      join = join === VOID ? 0 : join;
      miter = miter === VOID ? 10.0 : miter;
      dash = dash === VOID ? null : dash;
      phase = phase === VOID ? 0.0 : phase;
      this.lineWidth_1 = lineWidth;
      this.cap_1 = cap;
      this.join_1 = join;
      this.miter_1 = miter;
      this.dash_1 = dash;
      this.phase_1 = phase;
    }
    createStrokedShape_243y1u_k$(s) {
      var u = new Umriss();
      var r = this.lineWidth_1 / 2.0;
      var _iterator__ex2g4s = s.umriss_dwtnyp_k$().zuege_1x7rag_k$().iterator_jk1svi_k$();
      $l$loop: while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var zug = _iterator__ex2g4s.next_20eer_k$();
        var n = zug.get_size_woubt6_k$() / 2 | 0;
        if (n < 2)
          continue $l$loop;
        var lx = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
        var ly = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
        var rx = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
        var ry = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
        var inductionVariable = 0;
        if (inductionVariable < n)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'kotlin.math.max' call
            var b = i - 1 | 0;
            var a = Math.max(0, b);
            var tmp2 = n - 1 | 0;
            // Inline function 'kotlin.math.min' call
            var b_0 = i + 1 | 0;
            var b_1 = Math.min(tmp2, b_0);
            var dx = zug.get_c1px32_k$(imul(b_1, 2)) - zug.get_c1px32_k$(imul(a, 2));
            var dy = zug.get_c1px32_k$(imul(b_1, 2) + 1 | 0) - zug.get_c1px32_k$(imul(a, 2) + 1 | 0);
            // Inline function 'kotlin.math.hypot' call
            // Inline function 'kotlin.math.max' call
            var b_2 = hypot(dx, dy);
            var l = Math.max(1.0E-9, b_2);
            var nx = -dy / l * r;
            var ny = dx / l * r;
            lx.add_utx5q5_k$(zug.get_c1px32_k$(imul(i, 2)) + nx);
            ly.add_utx5q5_k$(zug.get_c1px32_k$(imul(i, 2) + 1 | 0) + ny);
            rx.add_utx5q5_k$(zug.get_c1px32_k$(imul(i, 2)) - nx);
            ry.add_utx5q5_k$(zug.get_c1px32_k$(imul(i, 2) + 1 | 0) - ny);
          }
           while (inductionVariable < n);
        u.bewege_m1xza9_k$(lx.get_c1px32_k$(0), ly.get_c1px32_k$(0));
        var inductionVariable_0 = 1;
        if (inductionVariable_0 < n)
          do {
            var i_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            u.linie_yupbml_k$(lx.get_c1px32_k$(i_0), ly.get_c1px32_k$(i_0));
          }
           while (inductionVariable_0 < n);
        var ex = zug.get_c1px32_k$(imul(n - 1 | 0, 2));
        var ey = zug.get_c1px32_k$(imul(n - 1 | 0, 2) + 1 | 0);
        var tmp8 = ly.get_c1px32_k$(n - 1 | 0) - ey;
        // Inline function 'kotlin.math.atan2' call
        var x = lx.get_c1px32_k$(n - 1 | 0) - ex;
        var w1 = Math.atan2(tmp8, x);
        var inductionVariable_1 = 1;
        if (inductionVariable_1 <= 7)
          do {
            var k = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            // Inline function 'kotlin.math.cos' call
            var x_0 = w1 - 3.141592653589793 * k / 8;
            var tmp = ex + r * Math.cos(x_0);
            // Inline function 'kotlin.math.sin' call
            var x_1 = w1 - 3.141592653589793 * k / 8;
            var tmp$ret$6 = Math.sin(x_1);
            u.linie_yupbml_k$(tmp, ey + r * tmp$ret$6);
          }
           while (inductionVariable_1 <= 7);
        var inductionVariable_2 = n - 1 | 0;
        if (0 <= inductionVariable_2)
          do {
            var i_1 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + -1 | 0;
            u.linie_yupbml_k$(rx.get_c1px32_k$(i_1), ry.get_c1px32_k$(i_1));
          }
           while (0 <= inductionVariable_2);
        var ax = zug.get_c1px32_k$(0);
        var ay = zug.get_c1px32_k$(1);
        var tmp12 = ry.get_c1px32_k$(0) - ay;
        // Inline function 'kotlin.math.atan2' call
        var x_2 = rx.get_c1px32_k$(0) - ax;
        var w0 = Math.atan2(tmp12, x_2);
        var inductionVariable_3 = 1;
        if (inductionVariable_3 <= 7)
          do {
            var k_0 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            // Inline function 'kotlin.math.cos' call
            var x_3 = w0 - 3.141592653589793 * k_0 / 8;
            var tmp_0 = ax + r * Math.cos(x_3);
            // Inline function 'kotlin.math.sin' call
            var x_4 = w0 - 3.141592653589793 * k_0 / 8;
            var tmp$ret$9 = Math.sin(x_4);
            u.linie_yupbml_k$(tmp_0, ay + r * tmp$ret$9);
          }
           while (inductionVariable_3 <= 7);
        u.zu_9rb1wr_k$();
      }
      return FertigeForm.new_fx_awt_geom_FertigeForm_varz5y_k$(u);
    }
  }
  class ClipMarke {
    constructor(liste) {
      this.liste_1 = liste;
    }
    umriss_dwtnyp_k$() {
      return new Umriss();
    }
    contains_ow57vj_k$(x, y) {
      return false;
    }
    get_bounds2D_48s68g_k$() {
      return Double_1.new_fx_awt_geom_Rectangle2D_Double_41r8sj_k$();
    }
  }
  class Graphics2D {
    constructor(ctx, grund, grundAusschnitt) {
      grund = grund === VOID ? null : grund;
      grundAusschnitt = grundAusschnitt === VOID ? null : grundAusschnitt;
      this.ctx_1 = ctx;
      this.t_1 = !(grund == null) ? AffineTransform.new_fx_awt_geom_AffineTransform_gy1qan_k$(grund) : AffineTransform.new_fx_awt_geom_AffineTransform_99tqmf_k$();
      this.clips_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      this.gesichert_1 = 0;
      this.entsorgt_1 = false;
      this.paint_1 = Companion_getInstance_9().BLACK_1;
      this.color_1 = Companion_getInstance_9().BLACK_1;
      this.stroke_1 = new BasicStroke(1.0);
      this.font_1 = new Font('SansSerif', 0, 12);
      this.composite_1 = Companion_getInstance_11().SrcOver_1;
      this.ctx_1.save();
      this.gesichert_1 = this.gesichert_1 + 1 | 0;
      if (!(grundAusschnitt == null)) {
        var a = grundAusschnitt;
        // Inline function 'kotlin.math.floor' call
        var x = a.x_1 * this.t_1.m00__1 + this.t_1.m02__1;
        var l = Math.floor(x);
        // Inline function 'kotlin.math.floor' call
        var x_0 = a.y_1 * this.t_1.m11__1 + this.t_1.m12__1;
        var o = Math.floor(x_0);
        // Inline function 'kotlin.math.ceil' call
        var x_1 = (a.x_1 + a.width_1 | 0) * this.t_1.m00__1 + this.t_1.m02__1;
        var r = Math.ceil(x_1);
        // Inline function 'kotlin.math.ceil' call
        var x_2 = (a.y_1 + a.height_1 | 0) * this.t_1.m11__1 + this.t_1.m12__1;
        var u = Math.ceil(x_2);
        this.ctx_1.setTransform(1, 0, 0, 1, 0, 0);
        this.ctx_1.beginPath();
        this.ctx_1.rect(l, o, r - l, u - o);
        this.ctx_1.clip();
      }
      this.ctx_1.save();
      this.gesichert_1 = this.gesichert_1 + 1 | 0;
      setzeT(this);
    }
    set_color_rdzxj6_k$(wert) {
      this.color_1 = wert;
      this.paint_1 = wert;
    }
    get_fontMetrics_c0s645_k$() {
      return new FontMetrics(this);
    }
    dispose_3nnxhr_k$() {
      if (this.entsorgt_1)
        return Unit_instance;
      this.entsorgt_1 = true;
      while (this.gesichert_1 > 0) {
        this.ctx_1.restore();
        this.gesichert_1 = this.gesichert_1 - 1 | 0;
      }
    }
    setRenderingHint_y0jd0f_k$(schluessel, wert) {
    }
    set_transform_jqh5mt_k$(wert) {
      this.t_1 = AffineTransform.new_fx_awt_geom_AffineTransform_gy1qan_k$(wert);
      setzeT(this);
    }
    get_transform_px941v_k$() {
      return AffineTransform.new_fx_awt_geom_AffineTransform_gy1qan_k$(this.t_1);
    }
    transform_fdzmde_k$(a) {
      this.t_1.concatenate_v2jf6d_k$(a);
      setzeT(this);
    }
    translate_cys4vy_k$(x, y) {
      this.t_1.translate_cys4vy_k$(x, y);
      setzeT(this);
    }
    translate_8uwxz6_k$(x, y) {
      return this.translate_cys4vy_k$(x, y);
    }
    rotate_9kbnph_k$(w) {
      this.t_1.rotate_9kbnph_k$(w);
      setzeT(this);
    }
    scale_sr20cm_k$(sx, sy) {
      this.t_1.scale_sr20cm_k$(sx, sy);
      setzeT(this);
    }
    clip_dwodkh_k$(s) {
      var p = nativ(this, s.umriss_dwtnyp_k$(), this.t_1);
      this.clips_1.add_utx5q5_k$(p);
      this.ctx_1.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx_1.clip(p);
      setzeT(this);
    }
    set_clip_sfio55_k$(wert) {
      this.clips_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      if (wert instanceof ClipMarke) {
        this.clips_1.addAll_h3ej1q_k$(wert.liste_1);
      }
      wendeClipsAn(this);
      var tmp;
      if (!(wert == null)) {
        tmp = !(wert instanceof ClipMarke);
      } else {
        tmp = false;
      }
      if (tmp) {
        this.clip_dwodkh_k$(wert);
      }
    }
    get_clip_wok5uh_k$() {
      return new ClipMarke(ArrayList.new_kotlin_collections_ArrayList_nk3udn_k$(this.clips_1));
    }
    fill_miyyos_k$(s) {
      bereite(this, true);
      if (!(s instanceof Area)) {
        this.ctx_1.fill(nativ$default(this, s.umriss_dwtnyp_k$()), 'nonzero');
        return Unit_instance;
      }
      var iterator = s.teile_1.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i = index;
        index = index + 1 | 0;
        var teil = iterator.next_20eer_k$();
        this.ctx_1.save();
        var inductionVariable = 0;
        if (inductionVariable < i)
          do {
            var j = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            this.ctx_1.clip(aussen(this, s.teile_1.get_c1px32_k$(j)), 'evenodd');
          }
           while (inductionVariable < i);
        var _iterator__ex2g4s = s.loecher_1.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var loch = _iterator__ex2g4s.next_20eer_k$();
          this.ctx_1.clip(aussen(this, loch), 'evenodd');
        }
        this.ctx_1.fill(nativ$default(this, teil.umriss_dwtnyp_k$()), 'nonzero');
        this.ctx_1.restore();
      }
    }
    draw_3xuw63_k$(s) {
      bereite(this, false);
      if (!(s instanceof Area)) {
        this.ctx_1.stroke(nativ$default(this, s.umriss_dwtnyp_k$()));
        return Unit_instance;
      }
      var iterator = s.teile_1.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i = index;
        index = index + 1 | 0;
        var teil = iterator.next_20eer_k$();
        this.ctx_1.save();
        var iterator_0 = s.teile_1.iterator_jk1svi_k$();
        var index_0 = 0;
        while (iterator_0.hasNext_bitz1p_k$()) {
          var j = index_0;
          index_0 = index_0 + 1 | 0;
          var anderer = iterator_0.next_20eer_k$();
          if (!(j === i)) {
            this.ctx_1.clip(aussen(this, anderer), 'evenodd');
          }
        }
        var _iterator__ex2g4s = s.loecher_1.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var loch = _iterator__ex2g4s.next_20eer_k$();
          this.ctx_1.clip(aussen(this, loch), 'evenodd');
        }
        this.ctx_1.stroke(nativ$default(this, teil.umriss_dwtnyp_k$()));
        this.ctx_1.restore();
      }
      var _iterator__ex2g4s_0 = s.loecher_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var loch_0 = _iterator__ex2g4s_0.next_20eer_k$();
        this.ctx_1.save();
        var innen = new Path2D();
        var _iterator__ex2g4s_1 = s.teile_1.iterator_jk1svi_k$();
        while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
          var teil_0 = _iterator__ex2g4s_1.next_20eer_k$();
          innen.addPath(nativ$default(this, teil_0.umriss_dwtnyp_k$()));
        }
        this.ctx_1.clip(innen, 'nonzero');
        this.ctx_1.stroke(nativ$default(this, loch_0.umriss_dwtnyp_k$()));
        this.ctx_1.restore();
      }
    }
    fillRect_j7kpmf_k$(x, y, b, h) {
      bereite(this, true);
      this.ctx_1.fillRect(x, y, b, h);
    }
    drawImage_y4oraa_k$(b, x, y, beobachter) {
      bereite(this, true);
      this.ctx_1.drawImage(b.canvas_1, x, y);
      return true;
    }
    drawImage_623t7i_k$(b, x, y, breite, hoehe, beobachter) {
      bereite(this, true);
      this.ctx_1.drawImage(b.canvas_1, x, y, breite, hoehe);
      return true;
    }
    drawImage_5avw6y_k$(b, lage, beobachter) {
      bereite(this, true);
      var m = AffineTransform.new_fx_awt_geom_AffineTransform_gy1qan_k$(this.t_1);
      m.concatenate_v2jf6d_k$(lage);
      this.ctx_1.setTransform(m.m00__1, m.m10__1, m.m01__1, m.m11__1, m.m02__1, m.m12__1);
      this.ctx_1.drawImage(b.canvas_1, 0, 0);
      setzeT(this);
      return true;
    }
    textBreite_92uybc_k$(s) {
      this.ctx_1.font = this.font_1.get_css_35f29i_k$();
      var tmp = this.ctx_1.measureText(s).width;
      return roundToInt((!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE());
    }
    drawString_igi5at_k$(s, x, y) {
      bereite(this, true);
      this.ctx_1.font = this.font_1.get_css_35f29i_k$();
      this.ctx_1.fillText(s, x, y);
    }
  }
  class Umriss {
    constructor() {
      this.arten_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      this.zahlen_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    }
    bewege_m1xza9_k$(x, y) {
      this.arten_1.add_utx5q5_k$(0);
      this.zahlen_1.add_utx5q5_k$(x);
      this.zahlen_1.add_utx5q5_k$(y);
    }
    linie_yupbml_k$(x, y) {
      this.arten_1.add_utx5q5_k$(1);
      this.zahlen_1.add_utx5q5_k$(x);
      this.zahlen_1.add_utx5q5_k$(y);
    }
    quad_exd9jd_k$(cx, cy, x, y) {
      this.arten_1.add_utx5q5_k$(2);
      this.zahlen_1.add_utx5q5_k$(cx);
      this.zahlen_1.add_utx5q5_k$(cy);
      this.zahlen_1.add_utx5q5_k$(x);
      this.zahlen_1.add_utx5q5_k$(y);
    }
    kubik_2orz9m_k$(ax, ay, bx, by, x, y) {
      this.arten_1.add_utx5q5_k$(3);
      this.zahlen_1.add_utx5q5_k$(ax);
      this.zahlen_1.add_utx5q5_k$(ay);
      this.zahlen_1.add_utx5q5_k$(bx);
      this.zahlen_1.add_utx5q5_k$(by);
      this.zahlen_1.add_utx5q5_k$(x);
      this.zahlen_1.add_utx5q5_k$(y);
    }
    zu_9rb1wr_k$() {
      this.arten_1.add_utx5q5_k$(4);
    }
    bogen_k9zmpa_k$(cx, cy, rx, ry, start, weite, verbinden) {
      // Inline function 'kotlin.math.abs' call
      // Inline function 'kotlin.math.ceil' call
      var x = Math.abs(weite) / 90.0;
      var tmp$ret$1 = Math.ceil(x);
      // Inline function 'kotlin.math.max' call
      var b = numberToInt(tmp$ret$1);
      var n = Math.max(1, b);
      var schritt = weite / n * 3.141592653589793 / 180;
      var a = start * 3.141592653589793 / 180;
      // Inline function 'kotlin.math.cos' call
      var x_0 = a;
      var x0 = cx + rx * Math.cos(x_0);
      // Inline function 'kotlin.math.sin' call
      var x_1 = a;
      var y0 = cy - ry * Math.sin(x_1);
      if (verbinden) {
        this.linie_yupbml_k$(x0, y0);
      } else {
        this.bewege_m1xza9_k$(x0, y0);
      }
      var tmp = 4.0 / 3.0;
      // Inline function 'kotlin.math.tan' call
      var x_2 = schritt / 4;
      var k = tmp * Math.tan(x_2);
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var b_0 = a + schritt;
          // Inline function 'kotlin.math.cos' call
          var x_3 = a;
          var ax = cx + rx * Math.cos(x_3);
          // Inline function 'kotlin.math.sin' call
          var x_4 = a;
          var ay = cy - ry * Math.sin(x_4);
          // Inline function 'kotlin.math.cos' call
          var bx = cx + rx * Math.cos(b_0);
          // Inline function 'kotlin.math.sin' call
          var by = cy - ry * Math.sin(b_0);
          var tmp_0 = k * rx;
          // Inline function 'kotlin.math.sin' call
          var x_5 = a;
          var tmp_1 = ax - tmp_0 * Math.sin(x_5);
          var tmp_2 = k * ry;
          // Inline function 'kotlin.math.cos' call
          var x_6 = a;
          var tmp_3 = ay - tmp_2 * Math.cos(x_6);
          var tmp_4 = k * rx;
          // Inline function 'kotlin.math.sin' call
          var tmp_5 = bx + tmp_4 * Math.sin(b_0);
          var tmp_6 = k * ry;
          // Inline function 'kotlin.math.cos' call
          var tmp$ret$13 = Math.cos(b_0);
          this.kubik_2orz9m_k$(tmp_1, tmp_3, tmp_5, by + tmp_6 * tmp$ret$13, bx, by);
          a = b_0;
        }
         while (inductionVariable < n);
    }
    verschoben_ddtp9z_k$(t) {
      var u = new Umriss();
      u.arten_1.addAll_h3ej1q_k$(this.arten_1);
      var i = 0;
      while (i < this.zahlen_1.get_size_woubt6_k$()) {
        var x = this.zahlen_1.get_c1px32_k$(i);
        var y = this.zahlen_1.get_c1px32_k$(i + 1 | 0);
        u.zahlen_1.add_utx5q5_k$(t.m00__1 * x + t.m01__1 * y + t.m02__1);
        u.zahlen_1.add_utx5q5_k$(t.m10__1 * x + t.m11__1 * y + t.m12__1);
        i = i + 2 | 0;
      }
      return u;
    }
    zuege_1x7rag_k$() {
      var alle = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var zug = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var i = 0;
      var x = 0.0;
      var y = 0.0;
      var _iterator__ex2g4s = this.arten_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var art = _iterator__ex2g4s.next_20eer_k$();
        switch (art) {
          case 0:
            if (zug.get_size_woubt6_k$() >= 4) {
              alle.add_utx5q5_k$(zug);
            }

            zug = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
            x = this.zahlen_1.get_c1px32_k$(i);
            y = this.zahlen_1.get_c1px32_k$(i + 1 | 0);
            i = i + 2 | 0;
            zug.add_utx5q5_k$(x);
            zug.add_utx5q5_k$(y);
            break;
          case 1:
            x = this.zahlen_1.get_c1px32_k$(i);
            y = this.zahlen_1.get_c1px32_k$(i + 1 | 0);
            i = i + 2 | 0;
            zug.add_utx5q5_k$(x);
            zug.add_utx5q5_k$(y);
            break;
          case 2:
            var cx = this.zahlen_1.get_c1px32_k$(i);
            var cy = this.zahlen_1.get_c1px32_k$(i + 1 | 0);
            var ex = this.zahlen_1.get_c1px32_k$(i + 2 | 0);
            var ey = this.zahlen_1.get_c1px32_k$(i + 3 | 0);
            i = i + 4 | 0;
            var inductionVariable = 1;
            if (inductionVariable <= 10)
              do {
                var k = inductionVariable;
                inductionVariable = inductionVariable + 1 | 0;
                var t = k / 10.0;
                var s = 1 - t;
                zug.add_utx5q5_k$(s * s * x + 2 * s * t * cx + t * t * ex);
                zug.add_utx5q5_k$(s * s * y + 2 * s * t * cy + t * t * ey);
              }
               while (inductionVariable <= 10);
            x = ex;
            y = ey;
            break;
          case 3:
            var ax = this.zahlen_1.get_c1px32_k$(i);
            var ay = this.zahlen_1.get_c1px32_k$(i + 1 | 0);
            var bx = this.zahlen_1.get_c1px32_k$(i + 2 | 0);
            var by = this.zahlen_1.get_c1px32_k$(i + 3 | 0);
            var ex_0 = this.zahlen_1.get_c1px32_k$(i + 4 | 0);
            var ey_0 = this.zahlen_1.get_c1px32_k$(i + 5 | 0);
            i = i + 6 | 0;
            var inductionVariable_0 = 1;
            if (inductionVariable_0 <= 12)
              do {
                var k_0 = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                var t_0 = k_0 / 12.0;
                var s_0 = 1 - t_0;
                zug.add_utx5q5_k$(s_0 * s_0 * s_0 * x + 3 * s_0 * s_0 * t_0 * ax + 3 * s_0 * t_0 * t_0 * bx + t_0 * t_0 * t_0 * ex_0);
                zug.add_utx5q5_k$(s_0 * s_0 * s_0 * y + 3 * s_0 * s_0 * t_0 * ay + 3 * s_0 * t_0 * t_0 * by + t_0 * t_0 * t_0 * ey_0);
              }
               while (inductionVariable_0 <= 12);
            x = ex_0;
            y = ey_0;
            break;
          default:
            if (zug.get_size_woubt6_k$() >= 2) {
              x = zug.get_c1px32_k$(0);
              y = zug.get_c1px32_k$(1);
            }

            break;
        }
      }
      if (zug.get_size_woubt6_k$() >= 4) {
        alle.add_utx5q5_k$(zug);
      }
      return alle;
    }
  }
  class Form {
    static new_fx_awt_geom_Form_d6z0ns_k$() {
      return createThis(this);
    }
    contains_ow57vj_k$(x, y) {
      var windung = 0;
      var _iterator__ex2g4s = this.umriss_dwtnyp_k$().zuege_1x7rag_k$().iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var zug = _iterator__ex2g4s.next_20eer_k$();
        var n = zug.get_size_woubt6_k$() / 2 | 0;
        var inductionVariable = 0;
        if (inductionVariable < n)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var x1 = zug.get_c1px32_k$(imul(i, 2));
            var y1 = zug.get_c1px32_k$(imul(i, 2) + 1 | 0);
            var j = (i + 1 | 0) % n | 0;
            var x2 = zug.get_c1px32_k$(imul(j, 2));
            var y2 = zug.get_c1px32_k$(imul(j, 2) + 1 | 0);
            if (y1 <= y) {
              if (y2 > y && (x2 - x1) * (y - y1) - (x - x1) * (y2 - y1) > 0) {
                windung = windung + 1 | 0;
              }
            } else if (y2 <= y && (x2 - x1) * (y - y1) - (x - x1) * (y2 - y1) < 0) {
              windung = windung - 1 | 0;
            }
          }
           while (inductionVariable < n);
      }
      return !(windung === 0);
    }
    get_bounds2D_48s68g_k$() {
      var l = 1.7976931348623157E308;
      var o = 1.7976931348623157E308;
      var r = -1.7976931348623157E308;
      var u = -1.7976931348623157E308;
      var _iterator__ex2g4s = this.umriss_dwtnyp_k$().zuege_1x7rag_k$().iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var zug = _iterator__ex2g4s.next_20eer_k$();
        var i = 0;
        while (i < zug.get_size_woubt6_k$()) {
          var tmp0 = l;
          // Inline function 'kotlin.math.min' call
          var b = zug.get_c1px32_k$(i);
          l = Math.min(tmp0, b);
          var tmp2 = r;
          // Inline function 'kotlin.math.max' call
          var b_0 = zug.get_c1px32_k$(i);
          r = Math.max(tmp2, b_0);
          var tmp4 = o;
          // Inline function 'kotlin.math.min' call
          var b_1 = zug.get_c1px32_k$(i + 1 | 0);
          o = Math.min(tmp4, b_1);
          var tmp6 = u;
          // Inline function 'kotlin.math.max' call
          var b_2 = zug.get_c1px32_k$(i + 1 | 0);
          u = Math.max(tmp6, b_2);
          i = i + 2 | 0;
        }
      }
      return l > r ? Double_1.new_fx_awt_geom_Rectangle2D_Double_41r8sj_k$() : Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(l, o, r - l, u - o);
    }
  }
  class Point2D {
    constructor(x, y) {
      this.x_1 = x;
      this.y_1 = y;
    }
  }
  class Double extends Point2D {}
  class Path2D_0 extends Form {
    static new_fx_awt_geom_Path2D_uvkvp1_k$() {
      var $this = this.new_fx_awt_geom_Form_d6z0ns_k$();
      $this.u_1 = new Umriss();
      return $this;
    }
    umriss_dwtnyp_k$() {
      return this.u_1;
    }
    moveTo_ltzpwk_k$(x, y) {
      return this.u_1.bewege_m1xza9_k$(x, y);
    }
    lineTo_a1jkg1_k$(x, y) {
      return this.u_1.linie_yupbml_k$(x, y);
    }
    quadTo_w4y8r6_k$(cx, cy, x, y) {
      return this.u_1.quad_exd9jd_k$(cx, cy, x, y);
    }
    curveTo_wfsls6_k$(ax, ay, bx, by, x, y) {
      return this.u_1.kubik_2orz9m_k$(ax, ay, bx, by, x, y);
    }
    closePath_hm2tg3_k$() {
      return this.u_1.zu_9rb1wr_k$();
    }
  }
  class Double_0 extends Path2D_0 {
    static new_fx_awt_geom_Path2D_Double_a1usyt_k$() {
      return this.new_fx_awt_geom_Path2D_uvkvp1_k$();
    }
  }
  class Rectangle2D extends Form {
    static new_fx_awt_geom_Rectangle2D_u86j83_k$(x, y, width, height) {
      var $this = this.new_fx_awt_geom_Form_d6z0ns_k$();
      $this.x_1 = x;
      $this.y_1 = y;
      $this.width_1 = width;
      $this.height_1 = height;
      return $this;
    }
    get_centerX_c9mbwa_k$() {
      return this.x_1 + this.width_1 / 2;
    }
    get_centerY_c9mbwb_k$() {
      return this.y_1 + this.height_1 / 2;
    }
    umriss_dwtnyp_k$() {
      var u = new Umriss();
      u.bewege_m1xza9_k$(this.x_1, this.y_1);
      u.linie_yupbml_k$(this.x_1 + this.width_1, this.y_1);
      u.linie_yupbml_k$(this.x_1 + this.width_1, this.y_1 + this.height_1);
      u.linie_yupbml_k$(this.x_1, this.y_1 + this.height_1);
      u.zu_9rb1wr_k$();
      return u;
    }
    contains_ow57vj_k$(x, y) {
      return x >= this.x_1 && x < this.x_1 + this.width_1 && y >= this.y_1 && y < this.y_1 + this.height_1;
    }
    get_bounds2D_48s68g_k$() {
      return Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(this.x_1, this.y_1, this.width_1, this.height_1);
    }
  }
  class Double_1 extends Rectangle2D {
    static new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(x, y, width, height) {
      return this.new_fx_awt_geom_Rectangle2D_u86j83_k$(x, y, width, height);
    }
    static new_fx_awt_geom_Rectangle2D_Double_41r8sj_k$() {
      return this.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(0.0, 0.0, 0.0, 0.0);
    }
  }
  class RoundRectangle2D extends Form {
    static new_fx_awt_geom_RoundRectangle2D_12v6e1_k$(x, y, width, height, arcWidth, arcHeight) {
      var $this = this.new_fx_awt_geom_Form_d6z0ns_k$();
      $this.x_1 = x;
      $this.y_1 = y;
      $this.width_1 = width;
      $this.height_1 = height;
      $this.arcWidth_1 = arcWidth;
      $this.arcHeight_1 = arcHeight;
      return $this;
    }
    umriss_dwtnyp_k$() {
      var tmp0 = this.arcWidth_1 / 2;
      // Inline function 'kotlin.math.min' call
      var b = this.width_1 / 2;
      var rx = Math.min(tmp0, b);
      var tmp2 = this.arcHeight_1 / 2;
      // Inline function 'kotlin.math.min' call
      var b_0 = this.height_1 / 2;
      var ry = Math.min(tmp2, b_0);
      var u = new Umriss();
      if (rx <= 0 || ry <= 0) {
        u.bewege_m1xza9_k$(this.x_1, this.y_1);
        u.linie_yupbml_k$(this.x_1 + this.width_1, this.y_1);
        u.linie_yupbml_k$(this.x_1 + this.width_1, this.y_1 + this.height_1);
        u.linie_yupbml_k$(this.x_1, this.y_1 + this.height_1);
        u.zu_9rb1wr_k$();
        return u;
      }
      u.bewege_m1xza9_k$(this.x_1 + rx, this.y_1);
      u.linie_yupbml_k$(this.x_1 + this.width_1 - rx, this.y_1);
      u.bogen_k9zmpa_k$(this.x_1 + this.width_1 - rx, this.y_1 + ry, rx, ry, 90.0, -90.0, true);
      u.linie_yupbml_k$(this.x_1 + this.width_1, this.y_1 + this.height_1 - ry);
      u.bogen_k9zmpa_k$(this.x_1 + this.width_1 - rx, this.y_1 + this.height_1 - ry, rx, ry, 0.0, -90.0, true);
      u.linie_yupbml_k$(this.x_1 + rx, this.y_1 + this.height_1);
      u.bogen_k9zmpa_k$(this.x_1 + rx, this.y_1 + this.height_1 - ry, rx, ry, 270.0, -90.0, true);
      u.linie_yupbml_k$(this.x_1, this.y_1 + ry);
      u.bogen_k9zmpa_k$(this.x_1 + rx, this.y_1 + ry, rx, ry, 180.0, -90.0, true);
      u.zu_9rb1wr_k$();
      return u;
    }
  }
  class Double_2 extends RoundRectangle2D {
    static new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(x, y, width, height, arcWidth, arcHeight) {
      return this.new_fx_awt_geom_RoundRectangle2D_12v6e1_k$(x, y, width, height, arcWidth, arcHeight);
    }
  }
  class Ellipse2D extends Form {
    static new_fx_awt_geom_Ellipse2D_252hcs_k$(x, y, width, height) {
      var $this = this.new_fx_awt_geom_Form_d6z0ns_k$();
      $this.x_1 = x;
      $this.y_1 = y;
      $this.width_1 = width;
      $this.height_1 = height;
      return $this;
    }
    umriss_dwtnyp_k$() {
      var u = new Umriss();
      u.bogen_k9zmpa_k$(this.x_1 + this.width_1 / 2, this.y_1 + this.height_1 / 2, this.width_1 / 2, this.height_1 / 2, 0.0, -360.0, false);
      u.zu_9rb1wr_k$();
      return u;
    }
    contains_ow57vj_k$(x, y) {
      if (this.width_1 <= 0 || this.height_1 <= 0)
        return false;
      var dx = (x - (this.x_1 + this.width_1 / 2)) / (this.width_1 / 2);
      var dy = (y - (this.y_1 + this.height_1 / 2)) / (this.height_1 / 2);
      return dx * dx + dy * dy <= 1;
    }
  }
  class Double_3 extends Ellipse2D {
    static new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(x, y, width, height) {
      return this.new_fx_awt_geom_Ellipse2D_252hcs_k$(x, y, width, height);
    }
  }
  class Line2D extends Form {
    static new_fx_awt_geom_Line2D_a4pel6_k$(x1, y1, x2, y2) {
      var $this = this.new_fx_awt_geom_Form_d6z0ns_k$();
      $this.x1__1 = x1;
      $this.y1__1 = y1;
      $this.x2__1 = x2;
      $this.y2__1 = y2;
      return $this;
    }
    umriss_dwtnyp_k$() {
      var u = new Umriss();
      u.bewege_m1xza9_k$(this.x1__1, this.y1__1);
      u.linie_yupbml_k$(this.x2__1, this.y2__1);
      return u;
    }
    contains_ow57vj_k$(x, y) {
      return false;
    }
  }
  class Double_4 extends Line2D {
    static new_fx_awt_geom_Line2D_Double_kw2szu_k$(x1, y1, x2, y2) {
      return this.new_fx_awt_geom_Line2D_a4pel6_k$(x1, y1, x2, y2);
    }
  }
  class Arc2D extends Form {
    static new_fx_awt_geom_Arc2D_e0p5mw_k$(x, y, width, height, start, extent, type) {
      var $this = this.new_fx_awt_geom_Form_d6z0ns_k$();
      $this.x_1 = x;
      $this.y_1 = y;
      $this.width_1 = width;
      $this.height_1 = height;
      $this.start_1 = start;
      $this.extent_1 = extent;
      $this.type_1 = type;
      return $this;
    }
    umriss_dwtnyp_k$() {
      var u = new Umriss();
      var cx = this.x_1 + this.width_1 / 2;
      var cy = this.y_1 + this.height_1 / 2;
      if (this.type_1 === 2) {
        u.bewege_m1xza9_k$(cx, cy);
        u.bogen_k9zmpa_k$(cx, cy, this.width_1 / 2, this.height_1 / 2, this.start_1, this.extent_1, true);
        u.zu_9rb1wr_k$();
      } else {
        u.bogen_k9zmpa_k$(cx, cy, this.width_1 / 2, this.height_1 / 2, this.start_1, this.extent_1, false);
        if (this.type_1 === 1) {
          u.zu_9rb1wr_k$();
        }
      }
      return u;
    }
  }
  class Double_5 extends Arc2D {
    static new_fx_awt_geom_Arc2D_Double_r0uap4_k$(x, y, width, height, start, extent, type) {
      return this.new_fx_awt_geom_Arc2D_e0p5mw_k$(x, y, width, height, start, extent, type);
    }
  }
  class Companion_13 {
    constructor() {
      this.OPEN_1 = 0;
      this.CHORD_1 = 1;
      this.PIE_1 = 2;
    }
  }
  class QuadCurve2D extends Form {
    static new_fx_awt_geom_QuadCurve2D_lv0d2e_k$(x1, y1, cx, cy, x2, y2) {
      var $this = this.new_fx_awt_geom_Form_d6z0ns_k$();
      $this.x1__1 = x1;
      $this.y1__1 = y1;
      $this.cx_1 = cx;
      $this.cy_1 = cy;
      $this.x2__1 = x2;
      $this.y2__1 = y2;
      return $this;
    }
    umriss_dwtnyp_k$() {
      var u = new Umriss();
      u.bewege_m1xza9_k$(this.x1__1, this.y1__1);
      u.quad_exd9jd_k$(this.cx_1, this.cy_1, this.x2__1, this.y2__1);
      return u;
    }
    contains_ow57vj_k$(x, y) {
      return false;
    }
  }
  class Double_6 extends QuadCurve2D {
    static new_fx_awt_geom_QuadCurve2D_Double_utmu96_k$(x1, y1, cx, cy, x2, y2) {
      return this.new_fx_awt_geom_QuadCurve2D_lv0d2e_k$(x1, y1, cx, cy, x2, y2);
    }
  }
  class CubicCurve2D extends Form {
    static new_fx_awt_geom_CubicCurve2D_gzb8rv_k$(x1, y1, ax, ay, bx, by, x2, y2) {
      var $this = this.new_fx_awt_geom_Form_d6z0ns_k$();
      $this.x1__1 = x1;
      $this.y1__1 = y1;
      $this.ax_1 = ax;
      $this.ay_1 = ay;
      $this.bx_1 = bx;
      $this.by_1 = by;
      $this.x2__1 = x2;
      $this.y2__1 = y2;
      return $this;
    }
    umriss_dwtnyp_k$() {
      var u = new Umriss();
      u.bewege_m1xza9_k$(this.x1__1, this.y1__1);
      u.kubik_2orz9m_k$(this.ax_1, this.ay_1, this.bx_1, this.by_1, this.x2__1, this.y2__1);
      return u;
    }
    contains_ow57vj_k$(x, y) {
      return false;
    }
  }
  class Double_7 extends CubicCurve2D {
    static new_fx_awt_geom_CubicCurve2D_Double_78i3yd_k$(x1, y1, ax, ay, bx, by, x2, y2) {
      return this.new_fx_awt_geom_CubicCurve2D_gzb8rv_k$(x1, y1, ax, ay, bx, by, x2, y2);
    }
  }
  class FertigeForm extends Form {
    static new_fx_awt_geom_FertigeForm_varz5y_k$(u) {
      var $this = this.new_fx_awt_geom_Form_d6z0ns_k$();
      $this.u_1 = u;
      return $this;
    }
    umriss_dwtnyp_k$() {
      return this.u_1;
    }
  }
  class Area {
    static new_fx_awt_geom_Area_d6vvmp_k$() {
      var $this = createThis(this);
      $this.teile_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      $this.loecher_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      return $this;
    }
    static new_fx_awt_geom_Area_5l7ege_k$(s) {
      var $this = this.new_fx_awt_geom_Area_d6vvmp_k$();
      if (s instanceof Area) {
        $this.teile_1.addAll_h3ej1q_k$(s.teile_1);
        $this.loecher_1.addAll_h3ej1q_k$(s.loecher_1);
      } else {
        $this.teile_1.add_utx5q5_k$(s);
      }
      return $this;
    }
    add_q9nwww_k$(a) {
      this.teile_1.addAll_h3ej1q_k$(a.teile_1);
      this.loecher_1.addAll_h3ej1q_k$(a.loecher_1);
    }
    subtract_u8x9yr_k$(a) {
      this.loecher_1.addAll_h3ej1q_k$(a.teile_1);
    }
    createTransformedArea_qcgt42_k$(t) {
      var n = Area.new_fx_awt_geom_Area_d6vvmp_k$();
      var _iterator__ex2g4s = this.teile_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var s = _iterator__ex2g4s.next_20eer_k$();
        n.teile_1.add_utx5q5_k$(t.createTransformedShape_yts5ur_k$(s));
      }
      var _iterator__ex2g4s_0 = this.loecher_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var s_0 = _iterator__ex2g4s_0.next_20eer_k$();
        n.loecher_1.add_utx5q5_k$(t.createTransformedShape_yts5ur_k$(s_0));
      }
      return n;
    }
    umriss_dwtnyp_k$() {
      var u = new Umriss();
      var _iterator__ex2g4s = this.teile_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var s = _iterator__ex2g4s.next_20eer_k$();
        var v = s.umriss_dwtnyp_k$();
        u.arten_1.addAll_h3ej1q_k$(v.arten_1);
        u.zahlen_1.addAll_h3ej1q_k$(v.zahlen_1);
      }
      return u;
    }
    contains_ow57vj_k$(x, y) {
      var tmp;
      var tmp0 = this.teile_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.isEmpty_y1axqb_k$();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'fx.awt.geom.Area.contains.<anonymous>' call
          if (element.contains_ow57vj_k$(x, y)) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      if (tmp$ret$0) {
        var tmp2 = this.loecher_1;
        var tmp$ret$2;
        $l$block_2: {
          // Inline function 'kotlin.collections.none' call
          var tmp_1;
          if (isInterface(tmp2, Collection)) {
            tmp_1 = tmp2.isEmpty_y1axqb_k$();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$2 = true;
            break $l$block_2;
          }
          var _iterator__ex2g4s_0 = tmp2.iterator_jk1svi_k$();
          while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
            var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
            // Inline function 'fx.awt.geom.Area.contains.<anonymous>' call
            if (element_0.contains_ow57vj_k$(x, y)) {
              tmp$ret$2 = false;
              break $l$block_2;
            }
          }
          tmp$ret$2 = true;
        }
        tmp = tmp$ret$2;
      } else {
        tmp = false;
      }
      return tmp;
    }
    get_bounds2D_48s68g_k$() {
      var l = 1.7976931348623157E308;
      var o = 1.7976931348623157E308;
      var r = -1.7976931348623157E308;
      var u = -1.7976931348623157E308;
      var _iterator__ex2g4s = this.teile_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var s = _iterator__ex2g4s.next_20eer_k$();
        var b = s.get_bounds2D_48s68g_k$();
        var tmp0 = l;
        // Inline function 'kotlin.math.min' call
        var b_0 = b.x_1;
        l = Math.min(tmp0, b_0);
        var tmp2 = o;
        // Inline function 'kotlin.math.min' call
        var b_1 = b.y_1;
        o = Math.min(tmp2, b_1);
        var tmp4 = r;
        // Inline function 'kotlin.math.max' call
        var b_2 = b.x_1 + b.width_1;
        r = Math.max(tmp4, b_2);
        var tmp6 = u;
        // Inline function 'kotlin.math.max' call
        var b_3 = b.y_1 + b.height_1;
        u = Math.max(tmp6, b_3);
      }
      return l > r ? Double_1.new_fx_awt_geom_Rectangle2D_Double_41r8sj_k$() : Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(l, o, r - l, u - o);
    }
  }
  class Companion_14 {
    getTranslateInstance_5kljnx_k$(x, y) {
      return AffineTransform.new_fx_awt_geom_AffineTransform_4akgvt_k$(1.0, 0.0, 0.0, 1.0, x, y);
    }
    getScaleInstance_7foi4p_k$(sx, sy) {
      return AffineTransform.new_fx_awt_geom_AffineTransform_4akgvt_k$(sx, 0.0, 0.0, sy, 0.0, 0.0);
    }
    getRotateInstance_wd3shs_k$(w, cx, cy) {
      var t = this.getTranslateInstance_5kljnx_k$(cx, cy);
      t.rotate_9kbnph_k$(w);
      t.translate_cys4vy_k$(-cx, -cy);
      return t;
    }
  }
  class AffineTransform {
    static new_fx_awt_geom_AffineTransform_4akgvt_k$(m00, m10, m01, m11, m02, m12) {
      var $this = createThis(this);
      $this.m00__1 = m00;
      $this.m10__1 = m10;
      $this.m01__1 = m01;
      $this.m11__1 = m11;
      $this.m02__1 = m02;
      $this.m12__1 = m12;
      return $this;
    }
    static new_fx_awt_geom_AffineTransform_99tqmf_k$() {
      return this.new_fx_awt_geom_AffineTransform_4akgvt_k$(1.0, 0.0, 0.0, 1.0, 0.0, 0.0);
    }
    static new_fx_awt_geom_AffineTransform_gy1qan_k$(t) {
      return this.new_fx_awt_geom_AffineTransform_4akgvt_k$(t.m00__1, t.m10__1, t.m01__1, t.m11__1, t.m02__1, t.m12__1);
    }
    concatenate_v2jf6d_k$(t) {
      var a = this.m00__1 * t.m00__1 + this.m01__1 * t.m10__1;
      var b = this.m00__1 * t.m01__1 + this.m01__1 * t.m11__1;
      var c = this.m00__1 * t.m02__1 + this.m01__1 * t.m12__1 + this.m02__1;
      var d = this.m10__1 * t.m00__1 + this.m11__1 * t.m10__1;
      var e = this.m10__1 * t.m01__1 + this.m11__1 * t.m11__1;
      var f = this.m10__1 * t.m02__1 + this.m11__1 * t.m12__1 + this.m12__1;
      this.m00__1 = a;
      this.m01__1 = b;
      this.m02__1 = c;
      this.m10__1 = d;
      this.m11__1 = e;
      this.m12__1 = f;
    }
    translate_cys4vy_k$(x, y) {
      return this.concatenate_v2jf6d_k$(AffineTransform.new_fx_awt_geom_AffineTransform_4akgvt_k$(1.0, 0.0, 0.0, 1.0, x, y));
    }
    scale_sr20cm_k$(sx, sy) {
      return this.concatenate_v2jf6d_k$(AffineTransform.new_fx_awt_geom_AffineTransform_4akgvt_k$(sx, 0.0, 0.0, sy, 0.0, 0.0));
    }
    rotate_9kbnph_k$(w) {
      // Inline function 'kotlin.math.cos' call
      var tmp = Math.cos(w);
      // Inline function 'kotlin.math.sin' call
      var tmp_0 = Math.sin(w);
      // Inline function 'kotlin.math.sin' call
      var tmp_1 = -Math.sin(w);
      // Inline function 'kotlin.math.cos' call
      var tmp$ret$3 = Math.cos(w);
      return this.concatenate_v2jf6d_k$(AffineTransform.new_fx_awt_geom_AffineTransform_4akgvt_k$(tmp, tmp_0, tmp_1, tmp$ret$3, 0.0, 0.0));
    }
    createInverse_1gppik_k$() {
      var det = this.m00__1 * this.m11__1 - this.m01__1 * this.m10__1;
      // Inline function 'kotlin.math.abs' call
      if (Math.abs(det) < 1.0E-12)
        return AffineTransform.new_fx_awt_geom_AffineTransform_99tqmf_k$();
      return AffineTransform.new_fx_awt_geom_AffineTransform_4akgvt_k$(this.m11__1 / det, -this.m10__1 / det, -this.m01__1 / det, this.m00__1 / det, (this.m01__1 * this.m12__1 - this.m11__1 * this.m02__1) / det, (this.m10__1 * this.m02__1 - this.m00__1 * this.m12__1) / det);
    }
    transform_gjojt1_k$(p, ziel) {
      var x = this.m00__1 * p.x_1 + this.m01__1 * p.y_1 + this.m02__1;
      var y = this.m10__1 * p.x_1 + this.m11__1 * p.y_1 + this.m12__1;
      if (!(ziel == null)) {
        ziel.x_1 = x;
        ziel.y_1 = y;
        return ziel;
      }
      return new Double(x, y);
    }
    createTransformedShape_yts5ur_k$(s) {
      var tmp;
      if (s instanceof Area) {
        tmp = s.createTransformedArea_qcgt42_k$(this);
      } else {
        tmp = FertigeForm.new_fx_awt_geom_FertigeForm_varz5y_k$(s.umriss_dwtnyp_k$().verschoben_ddtp9z_k$(this));
      }
      return tmp;
    }
  }
  class Companion_15 {
    constructor() {
      this.TYPE_INT_RGB_1 = 1;
      this.TYPE_INT_ARGB_1 = 2;
    }
  }
  class BufferedImage {
    constructor(width, height, type) {
      this.width_1 = width;
      this.height_1 = height;
      this.type_1 = type;
      this.canvas_1 = document.createElement('canvas');
      this.stift_1 = null;
      this.canvas_1.width = this.width_1;
      this.canvas_1.height = this.height_1;
      this.ctx_1 = this.canvas_1.getContext('2d');
      if (this.type_1 === 1) {
        this.ctx_1.fillStyle = '#000';
        this.ctx_1.fillRect(0, 0, this.width_1, this.height_1);
      }
    }
    createGraphics_gx8crr_k$() {
      var tmp0_safe_receiver = this.stift_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.dispose_3nnxhr_k$();
      }
      var g = new Graphics2D(this.ctx_1);
      this.stift_1 = g;
      return g;
    }
    getRGB_84u5av_k$(x, y) {
      var d = this.ctx_1.getImageData(x, y, 1, 1).data;
      var r = d[0];
      var g = d[1];
      var b = d[2];
      var a = d[3];
      return a << 24 | r << 16 | g << 8 | b;
    }
  }
  class Klang {
    constructor() {
      Klang_instance = this;
      this.an_1 = true;
      this.RATE_1 = 22050;
      this.plopTon_1 = ton$default(this, [new Triple(540.0, 260.0, 80)]);
      this.dingTon_1 = ton$default(this, [new Triple(880.0, 880.0, 130), new Triple(1320.0, 1320.0, 320)]);
      this.glitzerTon_1 = ton(this, [new Triple(1568.0, 1568.0, 70), new Triple(2093.0, 2093.0, 70), new Triple(2637.0, 2637.0, 160)], 0.14);
      this.wuschTon_1 = ton(this, [new Triple(760.0, 180.0, 240)], 0.16);
      this.zaehler_1 = 0;
      var tmp = this;
      tmp.tierToene$delegate_1 = lazy(Klang$tierToene$delegate$lambda);
      this.noten_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
    }
    note_64knwc_k$(hz) {
      var tmp0 = this.noten_1;
      // Inline function 'kotlin.collections.getOrPut' call
      var key = numberToInt(hz * 10);
      var value = tmp0.get_wei43m_k$(key);
      var tmp;
      if (value == null) {
        // Inline function 'Klang.note.<anonymous>' call
        var tmp_0 = Klang_getInstance();
        var tmp_1 = Klang_getInstance();
        // Inline function 'kotlin.doubleArrayOf' call
        var tmp_2 = new Float64Array([1.0, 0.0, 0.3, 0.1]);
        var tmp_3 = Klang$note$lambda(hz);
        var answer = zusammen(tmp_0, [laut(tmp_1, 520, 0.3, tmp_2, 0.0, tmp_3, Klang$note$lambda_0)]);
        tmp0.put_4fpzoq_k$(key, answer);
        tmp = answer;
      } else {
        tmp = value;
      }
      var tmp$ret$2 = tmp;
      return spiele(this, tmp$ret$2);
    }
    tier_morhwm_k$(nr) {
      return spiele(this, _get_tierToene__n513si(this).get_c1px32_k$(nr));
    }
    plop_fm1lvx_k$() {
      return spiele(this, this.plopTon_1);
    }
    ding_oqffam_k$() {
      return spiele(this, this.dingTon_1);
    }
    glitzer_dmx3i1_k$() {
      return spiele(this, this.glitzerTon_1);
    }
    wusch_yp0qsq_k$() {
      return spiele(this, this.wuschTon_1);
    }
  }
  class Figur {
    constructor(id, art, nr, x, y, groesse, winkel, farbe, bemalung) {
      this.id_1 = id;
      this.art_1 = art;
      this.nr_1 = nr;
      this.x_1 = x;
      this.y_1 = y;
      this.groesse_1 = groesse;
      this.winkel_1 = winkel;
      this.farbe_1 = farbe;
      this.bemalung_1 = bemalung;
    }
    mit_sba0qt_k$(x, y, groesse, winkel, bemalung) {
      return new Figur(this.id_1, this.art_1, this.nr_1, x, y, groesse, winkel, this.farbe_1, bemalung);
    }
    mit$default_caa7ga_k$(x, y, groesse, winkel, bemalung, $super) {
      x = x === VOID ? this.x_1 : x;
      y = y === VOID ? this.y_1 : y;
      groesse = groesse === VOID ? this.groesse_1 : groesse;
      winkel = winkel === VOID ? this.winkel_1 : winkel;
      bemalung = bemalung === VOID ? this.bemalung_1 : bemalung;
      return $super === VOID ? this.mit_sba0qt_k$(x, y, groesse, winkel, bemalung) : $super.mit_sba0qt_k$.call(this, x, y, groesse, winkel, bemalung);
    }
    lage_1z11v_k$() {
      var t = Companion_instance_14.getTranslateInstance_5kljnx_k$(this.x_1, this.y_1);
      t.rotate_9kbnph_k$(this.winkel_1);
      t.scale_sr20cm_k$(this.groesse_1 / 64, this.groesse_1 / 64);
      return t;
    }
    zuRaster_hrdx94_k$() {
      var t = Companion_instance_14.getScaleInstance_7foi4p_k$(6.4, 6.4);
      t.translate_cys4vy_k$(40.0, 40.0);
      t.concatenate_v2jf6d_k$(this.lage_1z11v_k$().createInverse_1gppik_k$());
      return t;
    }
    ecke_gmnuwo_k$(lx, ly) {
      return this.lage_1z11v_k$().transform_gjojt1_k$(new Double(lx, ly), null);
    }
    trifft_5g649o_k$(bx, by, grob) {
      var p = this.zuRaster_hrdx94_k$().transform_gjojt1_k$(new Double(bx, by), null);
      var tmp;
      if (grob) {
        var tmp0 = p.x_1 - 256;
        // Inline function 'kotlin.math.hypot' call
        var y = p.y_1 - 256;
        tmp = hypot(tmp0, y) < 20 * 6.4;
      } else {
        tmp = false;
      }
      if (tmp)
        return true;
      var px = numberToInt(p.x_1);
      var py = numberToInt(p.y_1);
      if (!(0 <= px ? px < 512 : false) || !(0 <= py ? py < 512 : false))
        return false;
      return (figurMaskeDaten(this.art_1, this.nr_1)[imul(py, 512) + px | 0] >>> 24 | 0) > 60;
    }
  }
  class Regung {
    constructor(winkel, mass, augenZu) {
      this.winkel_1 = winkel;
      this.mass_1 = mass;
      this.augenZu_1 = augenZu;
    }
  }
  class Stand {
    constructor(grund, farbe, figuren, welt) {
      this.grund_1 = grund;
      this.farbe_1 = farbe;
      this.figuren_1 = figuren;
      this.welt_1 = welt;
    }
  }
  class Malbild {
    constructor() {
      this.grund_1 = new BufferedImage(get_MB(), get_MH(), 1);
      this.farbe_1 = new BufferedImage(get_MB(), get_MH(), 2);
      this.figuren_1 = emptyList();
      this.strichEbene_1 = new BufferedImage(get_MB(), get_MH(), 2);
      this.naechsteId_1 = new Long(1, 0);
      this.welt_1 = 0;
      this.geaendert_1 = false;
      this.zurueck_1 = ArrayDeque.new_kotlin_collections_ArrayDeque_sf0swv_k$();
      this.vor_1 = ArrayDeque.new_kotlin_collections_ArrayDeque_sf0swv_k$();
      maleWelt(this, 0);
      this.gs_1 = null;
      this.basis_1 = AffineTransform.new_fx_awt_geom_AffineTransform_99tqmf_k$();
      this.durchgaenge_1 = listOf(AffineTransform.new_fx_awt_geom_AffineTransform_99tqmf_k$());
      this.zielFigur_1 = null;
      this.figurEbene_1 = null;
      this.art_1 = 0;
      this.muster_1 = 0;
      this.col_1 = Companion_getInstance_9().BLACK_1;
      this.breite_1 = 8.0;
      this.pinselB_1 = 8.0;
      this.x1__1 = 0.0;
      this.y1__1 = 0.0;
      this.mx_1 = 0.0;
      this.my_1 = 0.0;
      this.weg_1 = 0.0;
      this.rest_1 = 0.0;
      this.schritt_1 = 0;
      this.richtung_1 = -3.141592653589793 / 2;
      this.strichAlpha_1 = 1.0;
      this.strichAktiv_1 = false;
      this.zufall_1 = Default_getInstance();
      this.wuerfel_1 = Default_getInstance();
    }
    rueckgaengig_v1pfig_k$() {
      var tmp0_elvis_lhs = this.zurueck_1.removeLastOrNull_nruucc_k$();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return false;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var s = tmp;
      this.vor_1.addLast_gaaijb_k$(new Stand(this.grund_1, this.farbe_1, this.figuren_1, this.welt_1));
      setze(this, s);
      this.geaendert_1 = true;
      return true;
    }
    wiederholen_9mgf80_k$() {
      var tmp0_elvis_lhs = this.vor_1.removeLastOrNull_nruucc_k$();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return false;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var s = tmp;
      this.zurueck_1.addLast_gaaijb_k$(new Stand(this.grund_1, this.farbe_1, this.figuren_1, this.welt_1));
      setze(this, s);
      this.geaendert_1 = true;
      return true;
    }
    setzeWelt_bzi8nv_k$(nr) {
      merken(this);
      maleWelt(this, nr);
    }
    leeren_zi3lq9_k$() {
      merken(this);
      this.farbe_1 = new BufferedImage(get_MB(), get_MH(), 2);
      this.figuren_1 = emptyList();
    }
    flach_1m21hc_k$() {
      var b = new BufferedImage(get_MB(), get_MH(), 1);
      var g = b.createGraphics_gx8crr_k$();
      g.drawImage_y4oraa_k$(this.grund_1, 0, 0, null);
      g.drawImage_y4oraa_k$(this.farbe_1, 0, 0, null);
      schoen(g);
      g.scale_sr20cm_k$(get_K(), get_K());
      var _iterator__ex2g4s = this.figuren_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var f = _iterator__ex2g4s.next_20eer_k$();
        this.maleFigur_b5ocst_k$(g, f, null);
      }
      g.dispose_3nnxhr_k$();
      return b;
    }
    maleAufPapier_cgxlus_k$(zeichner) {
      merken(this);
      this.farbe_1 = bildKopie(this.farbe_1);
      var g = stift(this, this.farbe_1);
      zeichner(g);
      g.dispose_3nnxhr_k$();
    }
    laden_do3ne6_k$(bild) {
      merken(this);
      maleWelt(this, 0);
      this.figuren_1 = emptyList();
      this.farbe_1 = new BufferedImage(get_MB(), get_MH(), 2);
      var g = this.farbe_1.createGraphics_gx8crr_k$();
      schoen(g);
      g.drawImage_623t7i_k$(bild, 0, 0, get_MB(), get_MH(), null);
      g.dispose_3nnxhr_k$();
      this.geaendert_1 = false;
    }
    zeichne_qv1s7a_k$(g, x, y, b, h, regung) {
      g.drawImage_623t7i_k$(this.grund_1, x, y, b, h, null);
      g.drawImage_623t7i_k$(this.farbe_1, x, y, b, h, null);
      if (this.strichAktiv_1 && this.zielFigur_1 == null) {
        var alt = g.composite_1;
        g.composite_1 = Companion_getInstance_11().SrcOver_1.derive_mv4q29_k$(this.strichAlpha_1);
        g.drawImage_623t7i_k$(this.strichEbene_1, x, y, b, h, null);
        g.composite_1 = alt;
      }
      var alt_0 = g.get_transform_px941v_k$();
      g.translate_8uwxz6_k$(x, y);
      g.scale_sr20cm_k$(b / 1116, h / 700);
      var _iterator__ex2g4s = this.figuren_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var f = _iterator__ex2g4s.next_20eer_k$();
        this.maleFigur_b5ocst_k$(g, f, regung(f));
      }
      g.set_transform_jqh5mt_k$(alt_0);
    }
    maleFigur_b5ocst_k$(g, f, r) {
      var alt = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(f.x_1, f.y_1);
      var tmp1_elvis_lhs = r == null ? null : r.winkel_1;
      g.rotate_9kbnph_k$(f.winkel_1 + (tmp1_elvis_lhs == null ? 0.0 : tmp1_elvis_lhs));
      var tmp = f.groesse_1 / 64;
      var tmp3_elvis_lhs = r == null ? null : r.mass_1;
      var s = tmp * (tmp3_elvis_lhs == null ? 1.0 : tmp3_elvis_lhs);
      g.scale_sr20cm_k$(s, s);
      figurUnten(g, f.art_1, f.nr_1, f.farbe_1);
      var inFigur = Companion_instance_14.getTranslateInstance_5kljnx_k$(-40.0, -40.0);
      inFigur.scale_sr20cm_k$(1 / 6.4, 1 / 6.4);
      var tmp4_safe_receiver = f.bemalung_1;
      if (tmp4_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'Malbild.maleFigur.<anonymous>' call
        g.drawImage_5avw6y_k$(tmp4_safe_receiver, inFigur, null);
      }
      var ebene = this.figurEbene_1;
      var tmp_0;
      if (this.strichAktiv_1 && !(ebene == null)) {
        var tmp5_safe_receiver = this.zielFigur_1;
        tmp_0 = equals(tmp5_safe_receiver == null ? null : tmp5_safe_receiver.id_1, f.id_1);
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        var vorher = g.composite_1;
        g.composite_1 = Companion_getInstance_11().SrcOver_1.derive_mv4q29_k$(this.strichAlpha_1);
        g.drawImage_5avw6y_k$(ebene, inFigur, null);
        g.composite_1 = vorher;
      }
      var tmp7_elvis_lhs = r == null ? null : r.augenZu_1;
      figurOben(g, f.art_1, f.nr_1, tmp7_elvis_lhs == null ? false : tmp7_elvis_lhs);
      g.set_transform_jqh5mt_k$(alt);
    }
    figurBei_o3r4ww_k$(x, y, grob) {
      var inductionVariable = this.figuren_1.get_size_woubt6_k$() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          if (this.figuren_1.get_c1px32_k$(i).trifft_5g649o_k$(x, y, grob))
            return i;
        }
         while (0 <= inductionVariable);
      return -1;
    }
    figurBei$default_z1w0up_k$(x, y, grob, $super) {
      grob = grob === VOID ? false : grob;
      return $super === VOID ? this.figurBei_o3r4ww_k$(x, y, grob) : $super.figurBei_o3r4ww_k$.call(this, x, y, grob);
    }
    figur_kz4ghp_k$(id) {
      var tmp0 = this.figuren_1;
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'Malbild.figur.<anonymous>' call
          if (element.id_1.equals(id)) {
            tmp$ret$1 = element;
            break $l$block;
          }
        }
        tmp$ret$1 = null;
      }
      return tmp$ret$1;
    }
    neueFigur_byblbc_k$(art, nr, x, y, groesse, farbton) {
      merken(this);
      var _unary__edvuaz = this.naechsteId_1;
      this.naechsteId_1 = _unary__edvuaz.inc_28ke_k$();
      var f = new Figur(_unary__edvuaz, art, nr, x, y, groesse, 0.0, farbton, null);
      this.figuren_1 = plus(this.figuren_1, f);
      return f;
    }
    vorAenderung_jyv7z6_k$() {
      return merken(this);
    }
    setzeFigur_kjo1ey_k$(neu) {
      var tmp = this;
      // Inline function 'kotlin.collections.map' call
      var this_0 = this.figuren_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Malbild.setzeFigur.<anonymous>' call
        var tmp$ret$0 = item.id_1.equals(neu.id_1) ? neu : item;
        destination.add_utx5q5_k$(tmp$ret$0);
      }
      tmp.figuren_1 = destination;
    }
    nachVorn_jg749l_k$(id) {
      var tmp0_elvis_lhs = this.figur_kz4ghp_k$(id);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var f = tmp;
      var tmp_0 = this;
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = this.figuren_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Malbild.nachVorn.<anonymous>' call
        if (!element.id_1.equals(id)) {
          destination.add_utx5q5_k$(element);
        }
      }
      tmp_0.figuren_1 = plus(destination, f);
    }
    entferneFigur_8vy6s2_k$(id) {
      merken(this);
      var tmp = this;
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = this.figuren_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Malbild.entferneFigur.<anonymous>' call
        if (!element.id_1.equals(id)) {
          destination.add_utx5q5_k$(element);
        }
      }
      tmp.figuren_1 = destination;
    }
    get_maltGerade_e2smfn_k$() {
      return !(this.gs_1 == null);
    }
    strichStart_nk4zd7_k$(werkzeug, x, y, farbton, dicke, musterNr, spiegel) {
      merken(this);
      this.art_1 = werkzeug;
      this.muster_1 = musterNr;
      this.col_1 = farbton;
      var tmp = this;
      var tmp0_subject = this.art_1;
      tmp.breite_1 = dicke * (tmp0_subject === 1 ? 2.2 : tmp0_subject === 2 ? 1.6 : tmp0_subject === 3 ? 1.5 : tmp0_subject === 5 ? 1.4 : tmp0_subject === 8 ? 2.4 : 1.0);
      this.pinselB_1 = this.breite_1;
      this.strichAlpha_1 = this.art_1 === 3 ? 0.62 : 1.0;
      var fi = this.figurBei$default_z1w0up_k$(x, y);
      if (fi >= 0) {
        var alt = this.figuren_1.get_c1px32_k$(fi);
        var tmp1_safe_receiver = alt.bemalung_1;
        var tmp_0;
        if (tmp1_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.let' call
          // Inline function 'Malbild.strichStart.<anonymous>' call
          tmp_0 = bildKopie(tmp1_safe_receiver);
        }
        var tmp2_elvis_lhs = tmp_0;
        var bem = tmp2_elvis_lhs == null ? new BufferedImage(512, 512, 2) : tmp2_elvis_lhs;
        var neu = alt.mit$default_caa7ga_k$(VOID, VOID, VOID, VOID, bem);
        var tmp_1 = this;
        // Inline function 'kotlin.also' call
        var this_0 = toMutableList(this.figuren_1);
        // Inline function 'Malbild.strichStart.<anonymous>' call
        this_0.set_82063s_k$(fi, neu);
        tmp_1.figuren_1 = this_0;
        this.zielFigur_1 = neu;
        this.durchgaenge_1 = listOf(AffineTransform.new_fx_awt_geom_AffineTransform_99tqmf_k$());
        var g;
        if (this.art_1 === 8) {
          g = bem.createGraphics_gx8crr_k$();
          g.composite_1 = Companion_getInstance_11().Clear_1;
          this.figurEbene_1 = null;
          this.strichAktiv_1 = false;
        } else {
          var ebene = new BufferedImage(512, 512, 2);
          this.figurEbene_1 = ebene;
          g = ebene.createGraphics_gx8crr_k$();
          this.strichAktiv_1 = true;
        }
        schoen(g);
        g.transform_fdzmde_k$(neu.zuRaster_hrdx94_k$());
        this.gs_1 = g;
      } else {
        this.farbe_1 = bildKopie(this.farbe_1);
        this.zielFigur_1 = null;
        this.figurEbene_1 = null;
        this.durchgaenge_1 = spiegelungen(spiegel);
        if (this.art_1 === 8) {
          var tmp_2 = this;
          // Inline function 'kotlin.also' call
          var this_1 = stift(this, this.farbe_1);
          // Inline function 'Malbild.strichStart.<anonymous>' call
          this_1.composite_1 = Companion_getInstance_11().Clear_1;
          tmp_2.gs_1 = this_1;
          this.strichAktiv_1 = false;
        } else {
          bildLeeren(this.strichEbene_1);
          this.gs_1 = stift(this, this.strichEbene_1);
          this.strichAktiv_1 = true;
        }
      }
      this.basis_1 = ensureNotNull(this.gs_1).get_transform_px941v_k$();
      this.x1__1 = x;
      this.y1__1 = y;
      this.mx_1 = x;
      this.my_1 = y;
      this.weg_1 = 0.0;
      this.rest_1 = 0.0;
      this.schritt_1 = 0;
      this.richtung_1 = -3.141592653589793 / 2;
      var tmp_3;
      if (this.art_1 === 10) {
        var containsArg = this.muster_1;
        tmp_3 = 2 <= containsArg ? containsArg <= 3 : false;
      } else {
        tmp_3 = false;
      }
      if (tmp_3)
        this.rest_1 = 10.0;
      stueck(this, x, y, x, y, x, y, true);
    }
    strichWeiter_1mm77h_k$(x, y) {
      if (this.gs_1 == null)
        return emptyList();
      var tmp0 = x - this.x1__1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = y - this.y1__1;
      var d = hypot(tmp0, y_0);
      if (d < 0.7)
        return emptyList();
      var nmx = (this.x1__1 + x) / 2;
      var nmy = (this.y1__1 + y) / 2;
      if (this.art_1 === 1) {
        var tmp = this;
        var tmp_0 = this.pinselB_1 * 0.7;
        var tmp_1 = this.breite_1;
        // Inline function 'kotlin.math.min' call
        var a = d / 40.0;
        tmp.pinselB_1 = tmp_0 + tmp_1 * (1.25 - Math.min(a, 0.65)) * 0.3;
      }
      stueck$default(this, this.mx_1, this.my_1, this.x1__1, this.y1__1, nmx, nmy);
      this.weg_1 = this.weg_1 + d;
      var b = bereiche(this, this.mx_1, this.my_1, this.x1__1, this.y1__1, nmx, nmy);
      this.x1__1 = x;
      this.y1__1 = y;
      this.mx_1 = nmx;
      this.my_1 = nmy;
      return b;
    }
    spruehen_sug1lg_k$() {
      if (this.gs_1 == null || !(this.art_1 === 4))
        return emptyList();
      stueck$default(this, this.x1__1, this.y1__1, this.x1__1, this.y1__1, this.x1__1, this.y1__1);
      return bereiche(this, this.x1__1, this.y1__1, this.x1__1, this.y1__1, this.x1__1, this.y1__1);
    }
    strichEnde_xi3z49_k$() {
      var tmp0_elvis_lhs = this.gs_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var g = tmp;
      if (this.art_1 === 10 && this.schritt_1 === 0)
        this.rest_1 = 0.0;
      stueck$default(this, this.mx_1, this.my_1, this.x1__1, this.y1__1, this.x1__1, this.y1__1);
      g.dispose_3nnxhr_k$();
      this.gs_1 = null;
      if (this.strichAktiv_1) {
        var f = this.zielFigur_1;
        var ebene = this.figurEbene_1;
        var gf = !(f == null) ? ensureNotNull(f.bemalung_1).createGraphics_gx8crr_k$() : this.farbe_1.createGraphics_gx8crr_k$();
        gf.composite_1 = Companion_getInstance_11().SrcOver_1.derive_mv4q29_k$(this.strichAlpha_1);
        gf.drawImage_y4oraa_k$(!(f == null) && !(ebene == null) ? ebene : this.strichEbene_1, 0, 0, null);
        gf.dispose_3nnxhr_k$();
        this.strichAktiv_1 = false;
      }
      this.zielFigur_1 = null;
      this.figurEbene_1 = null;
    }
    fuellen_ohkn11_k$(x, y, farbton) {
      var argb = farbton.get_rgb_18ix0c_k$() | -16777216;
      var fi = this.figurBei$default_z1w0up_k$(x, y);
      if (fi >= 0) {
        var f = this.figuren_1.get_c1px32_k$(fi);
        var bild = new BufferedImage(512, 512, 2);
        var g = bild.createGraphics_gx8crr_k$();
        schoen(g);
        var gerade = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(512 / 2.0, 512 / 2.0);
        g.scale_sr20cm_k$(6.4, 6.4);
        var inFigur = g.get_transform_px941v_k$();
        figurUnten(g, f.art_1, f.nr_1, f.farbe_1);
        g.set_transform_jqh5mt_k$(gerade);
        var tmp0_safe_receiver = f.bemalung_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          // Inline function 'Malbild.fuellen.<anonymous>' call
          g.drawImage_y4oraa_k$(tmp0_safe_receiver, 0, 0, null);
        }
        g.set_transform_jqh5mt_k$(inFigur);
        figurOben(g, f.art_1, f.nr_1, false);
        g.dispose_3nnxhr_k$();
        var p = f.zuRaster_hrdx94_k$().transform_gjojt1_k$(new Double(x, y), null);
        var px = coerceIn_0(numberToInt(p.x_1), 0, 511);
        var py = coerceIn_0(numberToInt(p.y_1), 0, 511);
        var flaeche = flut(this, pixelLesen(bild), 512, 512, px, py, figurMaskeDaten(f.art_1, f.nr_1));
        merken(this);
        var tmp1_safe_receiver = f.bemalung_1;
        var tmp;
        if (tmp1_safe_receiver == null) {
          tmp = null;
        } else {
          // Inline function 'kotlin.let' call
          // Inline function 'Malbild.fuellen.<anonymous>' call
          tmp = bildKopie(tmp1_safe_receiver);
        }
        var tmp2_elvis_lhs = tmp;
        var bem = tmp2_elvis_lhs == null ? new BufferedImage(512, 512, 2) : tmp2_elvis_lhs;
        var ziel = pixelLesen(bem);
        var inductionVariable = 0;
        var last = flaeche.length - 1 | 0;
        if (inductionVariable <= last)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            if (!(flaeche[i] === 0)) {
              ziel[i] = argb;
            }
          }
           while (inductionVariable <= last);
        pixelSchreiben(bem, ziel);
        var tmp_0 = this;
        // Inline function 'kotlin.also' call
        var this_0 = toMutableList(this.figuren_1);
        // Inline function 'Malbild.fuellen.<anonymous>' call
        this_0.set_82063s_k$(fi, f.mit$default_caa7ga_k$(VOID, VOID, VOID, VOID, bem));
        tmp_0.figuren_1 = this_0;
        return true;
      }
      var px_0 = numberToInt(x * get_K());
      var py_0 = numberToInt(y * get_K());
      if (!(0 <= px_0 ? px_0 < get_MB() : false) || !(0 <= py_0 ? py_0 < get_MH() : false))
        return false;
      var papier = new BufferedImage(get_MB(), get_MH(), 1);
      var g_0 = papier.createGraphics_gx8crr_k$();
      g_0.drawImage_y4oraa_k$(this.grund_1, 0, 0, null);
      g_0.drawImage_y4oraa_k$(this.farbe_1, 0, 0, null);
      g_0.dispose_3nnxhr_k$();
      var flaeche_0 = flut(this, pixelLesen(papier), get_MB(), get_MH(), px_0, py_0, null);
      merken(this);
      this.farbe_1 = bildKopie(this.farbe_1);
      var ziel_0 = pixelLesen(this.farbe_1);
      var inductionVariable_0 = 0;
      var last_0 = flaeche_0.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (!(flaeche_0[i_0] === 0)) {
            ziel_0[i_0] = argb;
          }
        }
         while (inductionVariable_0 <= last_0);
      pixelSchreiben(this.farbe_1, ziel_0);
      return true;
    }
  }
  class Uhr {
    constructor(ms, aktion) {
      this.ms_1 = ms;
      this.aktion_1 = aktion;
      this.nummer_1 = null;
    }
    start_fyv442_k$() {
      if (this.nummer_1 == null) {
        var tmp = this;
        tmp.nummer_1 = get_fenster().setInterval(Uhr$start$lambda(this), this.ms_1);
      }
    }
    stop_pnug4y_k$() {
      if (this.nummer_1 != null) {
        get_fenster().clearInterval(this.nummer_1);
        this.nummer_1 = null;
      }
    }
  }
  class Sprecher {
    constructor() {
      this.nummer_1 = 0;
      this.tempo_1 = 1;
    }
    sag_ysj83_k$(text, pauseMs) {
      this.nummer_1 = this.nummer_1 + 1 | 0;
      var meine = this.nummer_1;
      if (pauseMs.compareTo_222nlo_k$(new Long(0, 0)) > 0) {
        get_fenster().setTimeout(Sprecher$sag$lambda(meine, text), pauseMs.toInt_1tsl84_k$());
      } else {
        sprich(this, text);
      }
    }
    sag$default_yiyv0b_k$(text, pauseMs, $super) {
      pauseMs = pauseMs === VOID ? new Long(0, 0) : pauseMs;
      var tmp;
      if ($super === VOID) {
        this.sag_ysj83_k$(text, pauseMs);
        tmp = Unit_instance;
      } else {
        tmp = $super.sag_ysj83_k$.call(this, text, pauseMs);
      }
      return tmp;
    }
    stop_pnug4y_k$() {
      this.nummer_1 = this.nummer_1 + 1 | 0;
      try {
        if (get_huelle() != null)
          get_huelle().speak('', this.tempo_1);
        else {
          var tmp0_safe_receiver = get_fenster().speechSynthesis;
          if (tmp0_safe_receiver == null)
            null;
          else
            tmp0_safe_receiver.cancel();
        }
      } catch ($p) {
        if ($p instanceof Error) {
          var e = $p;
        } else {
          throw $p;
        }
      }
    }
  }
  class sam$kotlin_Comparator$0 {
    constructor(function_0) {
      this.function_1 = function_0;
    }
    compare_bczr_k$(a, b) {
      return this.function_1(a, b);
    }
    compare(a, b) {
      return this.compare_bczr_k$(a, b);
    }
    getFunctionDelegate_jtodtf_k$() {
      return this.function_1;
    }
    equals(other) {
      var tmp;
      if (!(other == null) ? isInterface(other, Comparator) : false) {
        var tmp_0;
        if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
          tmp_0 = equals(this.getFunctionDelegate_jtodtf_k$(), other.getFunctionDelegate_jtodtf_k$());
        } else {
          tmp_0 = false;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      return hashCode(this.getFunctionDelegate_jtodtf_k$());
    }
  }
  class Speicher {
    constructor() {
      Speicher_instance = this;
      this.ersatzBilder_1 = LinkedHashMap.new_kotlin_collections_LinkedHashMap_ga0any_k$();
      this.ersatzZeit_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
    }
    get_ort_18iyyg_k$() {
      var tmp;
      if (get_huelle() != null) {
        var tmp_0 = get_huelle().imagesPath();
        tmp = (!(tmp_0 == null) ? typeof tmp_0 === 'string' : false) ? tmp_0 : THROW_CCE();
      } else {
        tmp = 'im Browser (nur bis zum Schlie\xDFen)';
      }
      return tmp;
    }
    bilder_myzlsk_k$() {
      if (get_huelle() == null) {
        // Inline function 'kotlin.collections.map' call
        var this_0 = this.ersatzBilder_1.get_keys_wop4xp_k$();
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
        var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var item = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'Speicher.bilder.<anonymous>' call
          var tmp0_elvis_lhs = Speicher_getInstance().ersatzZeit_1.get_wei43m_k$(item);
          var tmp$ret$0 = new BildEintrag(item, tmp0_elvis_lhs == null ? new Long(0, 0) : tmp0_elvis_lhs);
          destination.add_utx5q5_k$(tmp$ret$0);
        }
        // Inline function 'kotlin.collections.sortedByDescending' call
        // Inline function 'kotlin.comparisons.compareByDescending' call
        var tmp = Speicher$bilder$lambda;
        var tmp$ret$3 = new sam$kotlin_Comparator$0(tmp);
        return sortedWith(destination, tmp$ret$3);
      }
      var tmp_0;
      try {
        var tmp_1 = JSON;
        var tmp_2 = get_huelle().listImages();
        var liste = tmp_1.parse((!(tmp_2 == null) ? typeof tmp_2 === 'string' : false) ? tmp_2 : THROW_CCE());
        var n = liste.length;
        // Inline function 'kotlin.collections.map' call
        var this_1 = until(0, n);
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_1, 10));
        var inductionVariable = this_1.first_1;
        var last = this_1.last_1;
        if (inductionVariable <= last)
          do {
            var item_0 = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'Speicher.bilder.<anonymous>' call
            var it = item_0;
            var tmp_3 = liste[it].name;
            var tmp_4 = (!(tmp_3 == null) ? typeof tmp_3 === 'string' : false) ? tmp_3 : THROW_CCE();
            var tmp_5 = liste[it].time;
            var tmp$ret$5 = new BildEintrag(tmp_4, numberToLong((!(tmp_5 == null) ? typeof tmp_5 === 'number' : false) ? tmp_5 : THROW_CCE()));
            destination_0.add_utx5q5_k$(tmp$ret$5);
          }
           while (!(item_0 === last));
        tmp_0 = destination_0;
      } catch ($p) {
        var tmp_6;
        if ($p instanceof Error) {
          var e = $p;
          tmp_6 = emptyList();
        } else {
          throw $p;
        }
        tmp_0 = tmp_6;
      }
      return tmp_0;
    }
    speichere_nhb3by_k$(b, vorsilbe) {
      var tmp;
      try {
        var d = new Date();
        var basis = vorsilbe + '_' + d.getFullYear() + '-' + zwei(d.getMonth() + 1) + '-' + zwei(d.getDate()) + '_' + zwei(d.getHours()) + '-' + zwei(d.getMinutes()) + '-' + zwei(d.getSeconds());
        // Inline function 'kotlin.collections.map' call
        var this_0 = this.bilder_myzlsk_k$();
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
        var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var item = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'Speicher.speichere.<anonymous>' call
          var tmp$ret$0 = item.name_1;
          destination.add_utx5q5_k$(tmp$ret$0);
        }
        var vorhandene = toHashSet(destination);
        var name = basis + '.png';
        var nr = 1;
        while (vorhandene.contains_aljjnj_k$(name)) {
          name = basis + '_' + nr + '.png';
          nr = nr + 1 | 0;
        }
        var tmp_0 = b.canvas_1.toDataURL('image/png');
        var daten = (!(tmp_0 == null) ? typeof tmp_0 === 'string' : false) ? tmp_0 : THROW_CCE();
        var tmp_1;
        if (get_huelle() != null) {
          var tmp_2 = get_huelle().saveImage(name, substringAfter(daten, 'base64,'));
          tmp_1 = (!(tmp_2 == null) ? typeof tmp_2 === 'boolean' : false) ? tmp_2 : THROW_CCE();
        } else {
          var tmp2 = this.ersatzBilder_1;
          // Inline function 'kotlin.collections.set' call
          var key = name;
          tmp2.put_4fpzoq_k$(key, daten);
          var tmp5 = this.ersatzZeit_1;
          var tmp6 = name;
          // Inline function 'kotlin.collections.set' call
          var value = jetztMs();
          tmp5.put_4fpzoq_k$(tmp6, value);
          tmp_1 = true;
        }
        tmp = tmp_1;
      } catch ($p) {
        var tmp_3;
        if ($p instanceof Error) {
          var e = $p;
          tmp_3 = false;
        } else {
          throw $p;
        }
        tmp = tmp_3;
      }
      return tmp;
    }
    lade_vum060_k$(eintrag, fertig) {
      try {
        var tmp;
        if (get_huelle() != null) {
          var tmp_0 = get_huelle().loadImage(eintrag.name_1);
          tmp = 'data:image/png;base64,' + ((!(tmp_0 == null) ? typeof tmp_0 === 'string' : false) ? tmp_0 : THROW_CCE());
        } else {
          var tmp0_elvis_lhs = this.ersatzBilder_1.get_wei43m_k$(eintrag.name_1);
          tmp = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
        }
        var daten = tmp;
        if (daten.length < 40) {
          fertig(null);
          return Unit_instance;
        }
        var bild = new Image();
        bild.onload = Speicher$lade$lambda(bild, fertig);
        bild.onerror = Speicher$lade$lambda_0(fertig);
        bild.src = daten;
      } catch ($p) {
        if ($p instanceof Error) {
          var e = $p;
          fertig(null);
        } else {
          throw $p;
        }
      }
    }
    wert_zdijmy_k$(name) {
      var tmp;
      try {
        var tmp_0;
        if (get_huelle() != null) {
          var tmp_1 = get_huelle().getValue(name);
          var tmp0_safe_receiver = (tmp_1 == null ? true : typeof tmp_1 === 'string') ? tmp_1 : THROW_CCE();
          var tmp_2;
          if (tmp0_safe_receiver == null) {
            tmp_2 = null;
          } else {
            // Inline function 'kotlin.takeIf' call
            var tmp_3;
            // Inline function 'Speicher.wert.<anonymous>' call
            // Inline function 'kotlin.text.isNotEmpty' call
            if (charSequenceLength(tmp0_safe_receiver) > 0) {
              tmp_3 = tmp0_safe_receiver;
            } else {
              tmp_3 = null;
            }
            tmp_2 = tmp_3;
          }
          tmp_0 = tmp_2;
        } else {
          var tmp_4 = get_fenster().localStorage.getItem('farbenfreunde.' + name);
          tmp_0 = (tmp_4 == null ? true : typeof tmp_4 === 'string') ? tmp_4 : THROW_CCE();
        }
        tmp = tmp_0;
      } catch ($p) {
        var tmp_5;
        if ($p instanceof Error) {
          var e = $p;
          tmp_5 = null;
        } else {
          throw $p;
        }
        tmp = tmp_5;
      }
      return tmp;
    }
    setzeWert_a750fh_k$(name, wert) {
      try {
        if (get_huelle() != null)
          get_huelle().setValue(name, wert);
        else
          get_fenster().localStorage.setItem('farbenfreunde.' + name, wert);
      } catch ($p) {
        if ($p instanceof Error) {
          var e = $p;
        } else {
          throw $p;
        }
      }
    }
  }
  class Plattform {
    constructor() {
      Plattform_instance = this;
      this.name_1 = get_huelle() != null ? 'Android' : 'Browser';
      var tmp = this;
      var tmp_0;
      if (get_huelle() != null) {
        var tmp_1 = get_huelle().version();
        tmp_0 = (!(tmp_1 == null) ? typeof tmp_1 === 'string' : false) ? tmp_1 : THROW_CCE();
      } else {
        tmp_0 = 'Web';
      }
      tmp.version_1 = tmp_0;
      var tmp_2 = this;
      // Inline function 'kotlin.run' call
      // Inline function 'Plattform.bildFaktor.<anonymous>' call
      var tmp_3 = get_fenster().screen.width;
      var tmp0_elvis_lhs = (tmp_3 == null ? true : typeof tmp_3 === 'number') ? tmp_3 : THROW_CCE();
      var tmp0 = tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
      var tmp_4 = get_fenster().screen.height;
      var tmp1_elvis_lhs = (tmp_4 == null ? true : typeof tmp_4 === 'number') ? tmp_4 : THROW_CCE();
      // Inline function 'kotlin.math.min' call
      var b = tmp1_elvis_lhs == null ? 0.0 : tmp1_elvis_lhs;
      var schirm = Math.min(tmp0, b) * 0.92;
      var tmp_5 = get_fenster().innerHeight;
      var tmp2_elvis_lhs = (tmp_5 == null ? true : typeof tmp_5 === 'number') ? tmp_5 : THROW_CCE();
      // Inline function 'kotlin.math.max' call
      var a = tmp2_elvis_lhs == null ? 0.0 : tmp2_elvis_lhs;
      var hoehe = Math.max(a, schirm);
      var tmp_6 = get_fenster().devicePixelRatio;
      var tmp3_elvis_lhs = (tmp_6 == null ? true : typeof tmp_6 === 'number') ? tmp_6 : THROW_CCE();
      tmp_2.bildFaktor_1 = coerceIn_1(hoehe * (tmp3_elvis_lhs == null ? 1.0 : tmp3_elvis_lhs) / 960.0, 1.0, 1.5);
      this.finger_1 = true;
      this.kannBon_1 = get_huelle() != null;
      this.kannDrucken_1 = get_huelle() != null;
      this.kannOrdner_1 = false;
      this.kannVollbild_1 = false;
      var tmp_7 = this;
      var tmp_8;
      if (get_huelle() != null) {
        var tmp_9 = get_huelle().canUpdate();
        tmp_8 = (!(tmp_9 == null) ? typeof tmp_9 === 'boolean' : false) ? tmp_9 : THROW_CCE();
      } else {
        tmp_8 = false;
      }
      tmp_7.kannUpdate_1 = tmp_8;
      this.druckerGewaehlt_1 = null;
      this.druckStand_1 = null;
      this.updateFertig_1 = null;
      this.updateStand_1 = null;
      get_fenster().farbenUpdate = Plattform$lambda(this);
      get_fenster().farbenDrucker = Plattform$lambda_0(this);
      get_fenster().farbenDruck = Plattform$lambda_1(this);
      get_fenster().farbenUpdateStand = Plattform$lambda_2(this);
    }
    drucken_2oiy6q_k$(flach) {
      if (get_huelle() != null) {
        var tmp = flach.canvas_1.toDataURL('image/png');
        get_huelle().printImage(substringAfter((!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : THROW_CCE(), 'base64,'));
      }
    }
    get_bonDrucker_iivr0_k$() {
      var tmp;
      if (get_huelle() != null) {
        var tmp_0 = get_huelle().receiptPrinter();
        tmp = (!(tmp_0 == null) ? typeof tmp_0 === 'string' : false) ? tmp_0 : THROW_CCE();
      } else {
        tmp = '';
      }
      return tmp;
    }
    waehleBonDrucker_ll0fgp_k$(fertig) {
      if (get_huelle() == null)
        return Unit_instance;
      this.druckerGewaehlt_1 = fertig;
      get_huelle().chooseReceiptPrinter();
    }
    druckeBon_170s0y_k$(daten, stand) {
      if (get_huelle() == null) {
        stand('Das geht nur in der App.', true, true);
        return Unit_instance;
      }
      this.druckStand_1 = stand;
      var roh = StringBuilder.new_kotlin_text_StringBuilder_u46mrb_k$();
      var inductionVariable = 0;
      var last = daten.length;
      while (inductionVariable < last) {
        var b = daten[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        roh.append_58al37_k$(numberToChar(b & 255));
      }
      var tmp = get_fenster().btoa(roh.toString());
      get_huelle().printReceipt((!(tmp == null) ? typeof tmp === 'string' : false) ? tmp : THROW_CCE());
    }
    oeffneOrdner_2f17uf_k$() {
    }
    vollbild_w5vs88_k$() {
    }
    beenden_8j4qkx_k$() {
      if (get_huelle() != null) {
        get_huelle().exit();
      }
    }
    sucheUpdate_t7zvjn_k$(fertig) {
      if (get_huelle() == null) {
        fertig(null, null);
        return Unit_instance;
      }
      this.updateFertig_1 = fertig;
      get_huelle().checkUpdate();
    }
    installiereUpdate_oq3eoc_k$(stand) {
      if (get_huelle() == null) {
        stand('', true);
        return Unit_instance;
      }
      this.updateStand_1 = stand;
      get_huelle().installUpdate();
    }
  }
  class Flaeche {
    constructor() {
      this.canvas_1 = get_dokument().getElementById('flaeche');
      this.ctx_1 = this.canvas_1.getContext('2d');
      this.dpr_1 = 1.0;
      this.breite_1 = 1;
      this.hoehe_1 = 1;
      this.alles_1 = true;
      this.l_1 = 0;
      this.o_1 = 0;
      this.r_1 = 0;
      this.u_1 = 0;
      this.bestellt_1 = false;
    }
    get_breite_bkmc8e_k$() {
      return this.breite_1;
    }
    get_hoehe_isl2fm_k$() {
      return this.hoehe_1;
    }
    get_app_18j9e0_k$() {
      var tmp = this.app_1;
      if (!(tmp == null))
        return tmp;
      else {
        throwUninitializedPropertyAccessException('app');
      }
    }
    passeAn_vx6bch_k$() {
      var tmp = this;
      var tmp_0 = get_fenster().devicePixelRatio;
      var tmp0_elvis_lhs = (tmp_0 == null ? true : typeof tmp_0 === 'number') ? tmp_0 : THROW_CCE();
      tmp.dpr_1 = tmp0_elvis_lhs == null ? 1.0 : tmp0_elvis_lhs;
      var tmp_1 = this;
      var tmp_2 = get_fenster().innerWidth;
      // Inline function 'kotlin.math.max' call
      var b = numberToInt((!(tmp_2 == null) ? typeof tmp_2 === 'number' : false) ? tmp_2 : THROW_CCE());
      tmp_1.breite_1 = Math.max(1, b);
      var tmp_3 = this;
      var tmp_4 = get_fenster().innerHeight;
      // Inline function 'kotlin.math.max' call
      var b_0 = numberToInt((!(tmp_4 == null) ? typeof tmp_4 === 'number' : false) ? tmp_4 : THROW_CCE());
      tmp_3.hoehe_1 = Math.max(1, b_0);
      this.canvas_1.width = numberToInt(this.breite_1 * this.dpr_1);
      this.canvas_1.height = numberToInt(this.hoehe_1 * this.dpr_1);
      this.canvas_1.style.width = '' + this.breite_1 + 'px';
      this.canvas_1.style.height = '' + this.hoehe_1 + 'px';
      this.neuZeichnen_2f2kta_k$();
    }
    neuZeichnen_2f2kta_k$() {
      this.alles_1 = true;
      bestelle(this);
    }
    neuZeichnen_wdfkda_k$(x, y, b, h) {
      if (!this.alles_1) {
        if (this.r_1 <= this.l_1) {
          this.l_1 = x;
          this.o_1 = y;
          this.r_1 = x + b | 0;
          this.u_1 = y + h | 0;
        } else {
          var tmp = this;
          // Inline function 'kotlin.math.min' call
          var a = this.l_1;
          tmp.l_1 = Math.min(a, x);
          var tmp_0 = this;
          // Inline function 'kotlin.math.min' call
          var a_0 = this.o_1;
          tmp_0.o_1 = Math.min(a_0, y);
          var tmp_1 = this;
          var tmp4 = this.r_1;
          // Inline function 'kotlin.math.max' call
          var b_0 = x + b | 0;
          tmp_1.r_1 = Math.max(tmp4, b_0);
          var tmp_2 = this;
          var tmp6 = this.u_1;
          // Inline function 'kotlin.math.max' call
          var b_1 = y + h | 0;
          tmp_2.u_1 = Math.max(tmp6, b_1);
        }
      }
      bestelle(this);
    }
    zeichneJetzt_qdz7o7_k$() {
      this.bestellt_1 = false;
      var teil = this.alles_1 || this.r_1 <= this.l_1 ? null : new Rectangle(this.l_1, this.o_1, this.r_1 - this.l_1 | 0, this.u_1 - this.o_1 | 0);
      this.alles_1 = false;
      this.l_1 = 0;
      this.r_1 = 0;
      var g = new Graphics2D(this.ctx_1, Companion_instance_14.getScaleInstance_7foi4p_k$(this.dpr_1, this.dpr_1), teil);
      try {
        this.get_app_18j9e0_k$().zeichne_vhsrt_k$(g, teil);
      }finally {
        g.dispose_3nnxhr_k$();
      }
    }
    verbinde_il9arv_k$() {
      var unten = {_v: false};
      this.canvas_1.addEventListener('pointerdown', Flaeche$verbinde$lambda(unten, this));
      this.canvas_1.addEventListener('pointermove', Flaeche$verbinde$lambda_0(this, unten));
      var ende = Flaeche$verbinde$lambda_1(unten, this);
      this.canvas_1.addEventListener('pointerup', ende);
      this.canvas_1.addEventListener('pointercancel', ende);
      this.canvas_1.addEventListener('contextmenu', Flaeche$verbinde$lambda_2);
      get_fenster().addEventListener('resize', Flaeche$verbinde$lambda_3(this));
    }
  }
  class Spiel {
    constructor(w) {
      this.w_1 = w;
      this.stufe_1 = 0;
      this.feierKnopf_1 = null;
    }
    get_feierKnopf_e9c9l8_k$() {
      return this.feierKnopf_1;
    }
    stufeGeaendert_pss3is_k$() {
      return this.start_fyv442_k$();
    }
    druck_pvy4qn_k$(x, y) {
    }
    zieh_bu9im6_k$(x, y) {
    }
    los_ccy7wg_k$() {
    }
    tick_24asd_k$() {
      return false;
    }
  }
  class Spielwiese {
    constructor(app) {
      this.app_1 = app;
      this.spiele_1 = listOf_0([new Memory(this), new Ballons(this), new Tierstimmen(this), new Puzzle(this), new Versteck(this), new Schatten(this), new Punkte(this), new Verkleiden(this), new Unterschiede(this), new Xylophon(this), new Zahlenbild(this), new Labyrinth(this), new Zaehlen(this)]);
      this.aktiv_1 = null;
      this.zeit_1 = new Long(0, 0);
      this.dt_1 = new Long(0, 0);
      this.zufall_1 = Default_getInstance();
      this.sterne_1 = 0;
      this.feierSeit_1 = new Long(-1, -1);
      this.feierUm_1 = new Long(-1, -1);
      this.feierSterne_1 = 0;
      this.feierSticker_1 = -1;
    }
    ladeStand_ax6knk_k$() {
      var tmp = this;
      var tmp0_safe_receiver = Speicher_getInstance().wert_zdijmy_k$('sterne');
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toIntOrNull(tmp0_safe_receiver);
      tmp.sterne_1 = coerceIn_0(tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs, 0, 9999);
    }
    loescheStand_gp4bwp_k$() {
      this.sterne_1 = 0;
      speichereStand(this);
    }
    freigeschaltet_rotoq_k$(sticker) {
      return sticker < 8 || this.sterne_1 >= get_BELOHNUNG_AB().get_c1px32_k$(sticker - 8 | 0);
    }
    get_belegt_bdle5u_k$() {
      return this.feierUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 || this.feierSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0;
    }
    betreten_ls8gqf_k$() {
      this.aktiv_1 = null;
      this.feierSeit_1 = new Long(-1, -1);
      this.feierUm_1 = new Long(-1, -1);
      this.app_1.sag$default_1sotp3_k$('Spielewiese', 'Such dir ein Spiel aus!');
    }
    oeffne_jprh5v_k$(s) {
      this.aktiv_1 = s;
      this.feierSeit_1 = new Long(-1, -1);
      this.feierUm_1 = new Long(-1, -1);
      s.start_fyv442_k$();
    }
    hilfe_qhdlc6_k$() {
      var tmp0_safe_receiver = this.aktiv_1;
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        tmp0_safe_receiver.hilfe_qhdlc6_k$();
        tmp = Unit_instance;
      }
      var tmp1_elvis_lhs = tmp;
      var tmp_0;
      if (tmp1_elvis_lhs == null) {
        this.app_1.sag$default_1sotp3_k$('Spielewiese', 'Such dir ein Spiel aus!');
        tmp_0 = Unit_instance;
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      return tmp_0;
    }
    geschafft_dcv0rr_k$(inMs) {
      if (this.feierUm_1.compareTo_222nlo_k$(new Long(0, 0)) < 0)
        this.feierUm_1 = this.zeit_1.plus_gdf42y_k$(inMs);
    }
    geschafft$default_weohyd_k$(inMs, $super) {
      inMs = inMs === VOID ? new Long(800, 0) : inMs;
      var tmp;
      if ($super === VOID) {
        this.geschafft_dcv0rr_k$(inMs);
        tmp = Unit_instance;
      } else {
        tmp = $super.geschafft_dcv0rr_k$.call(this, inMs);
      }
      return tmp;
    }
    tick_mp7jeh_k$(schritt) {
      this.dt_1 = schritt;
      this.zeit_1 = this.zeit_1.plus_gdf42y_k$(schritt);
      var neu = false;
      if (this.feierUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.zeit_1.compareTo_222nlo_k$(this.feierUm_1) >= 0) {
        this.feierUm_1 = new Long(-1, -1);
        feiere(this);
        neu = true;
      }
      var tmp0_safe_receiver = this.aktiv_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.tick_24asd_k$();
      var spielNeu = tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
      return neu || spielNeu || this.feierSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0;
    }
    druck_pvy4qn_k$(x, y) {
      if (!this.get_belegt_bdle5u_k$()) {
        var tmp0_safe_receiver = this.aktiv_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          tmp0_safe_receiver.druck_pvy4qn_k$(x, y);
        }
      }
    }
    zieh_bu9im6_k$(x, y) {
      if (!this.get_belegt_bdle5u_k$()) {
        var tmp0_safe_receiver = this.aktiv_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          tmp0_safe_receiver.zieh_bu9im6_k$(x, y);
        }
      }
    }
    los_ccy7wg_k$() {
      var tmp0_safe_receiver = this.aktiv_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.los_ccy7wg_k$();
      }
    }
    menueFeld_vdrbjv_k$(i) {
      var n = this.spiele_1.get_size_woubt6_k$();
      var sp = n <= 4 ? n : n <= 8 ? 4 : 5;
      var ze = ((n + sp | 0) - 1 | 0) / sp | 0;
      var b = (1568.0 - 62 - imul(sp - 1 | 0, 22)) / sp;
      // Inline function 'kotlin.math.min' call
      var b_0 = (700.0 - 150 - imul(ze - 1 | 0, 18)) / ze;
      var h = Math.min(470.0, b_0);
      var y0 = 100.0 + 128 + (700.0 - 150 - (ze * h + imul(ze - 1 | 0, 18))) / 2;
      return Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(16.0 + 31 + (i % sp | 0) * (b + 22), y0 + (i / sp | 0) * (h + 18), b, h);
    }
    male_r79lvq_k$(g) {
      var s = this.aktiv_1;
      if (s == null) {
        maleAuswahl(this, g);
      } else {
        karte(g, 16.0, 100.0, 1568.0, 700.0, 26);
        s.male_r79lvq_k$(g);
      }
      maleLeiste(this, g);
      if (this.feierSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
        maleFeier(this, g);
      }
    }
  }
  class Karte {
    constructor(motiv) {
      this.motiv_1 = motiv;
      this.offen_1 = false;
      this.gefunden_1 = false;
      this.drehSeit_1 = new Long(-10000, -1);
    }
  }
  class Memory extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Tier-Memory';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.karten_1 = emptyList();
      this.spalten_1 = 4;
      this.zeilen_1 = 3;
      this.erste_1 = -1;
      this.zweite_1 = -1;
      this.zudeckenUm_1 = new Long(-1, -1);
      this.schonErklaert_1 = false;
      this.pastell_1 = listOf_0([c(16771529), c(14543871), c(14087415), c(15852543), c(16774084), c(16769263), c(14677464), c(16769246)]);
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    start_fyv442_k$() {
      this.spalten_1 = this.stufe_1 === 0 ? 4 : 5;
      this.zeilen_1 = this.stufe_1 === 0 ? 3 : 4;
      var tiere = toList(numberRangeToNumber(0, 7));
      var motive = this.stufe_1 === 0 ? take(shuffled_0(tiere, this.w_1.zufall_1), 6) : plus_0(tiere, take(shuffled_0(listOf_0([100, 102, 105, 106]), this.w_1.zufall_1), 2));
      var tmp = this;
      // Inline function 'kotlin.collections.map' call
      var this_0 = shuffled_0(plus_0(motive, motive), this.w_1.zufall_1);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Memory.start.<anonymous>' call
        var tmp$ret$0 = new Karte(item);
        destination.add_utx5q5_k$(tmp$ret$0);
      }
      tmp.karten_1 = destination;
      this.erste_1 = -1;
      this.zweite_1 = -1;
      this.zudeckenUm_1 = new Long(-1, -1);
      this.hilfe_qhdlc6_k$();
    }
    hilfe_qhdlc6_k$() {
      return this.w_1.app_1.sag$default_1sotp3_k$('Tier-Memory', 'Deck zwei gleiche Karten auf.');
    }
    feld_o368e9_k$(i) {
      var abstand = 18.0;
      var kh = (700.0 - 60 - (this.zeilen_1 - 1 | 0) * abstand) / this.zeilen_1;
      var tmp0 = (1568.0 - 100 - (this.spalten_1 - 1 | 0) * abstand) / this.spalten_1;
      // Inline function 'kotlin.math.min' call
      var b = kh * 1.12;
      var kb = Math.min(tmp0, b);
      var x0 = 16.0 + (1568.0 - (this.spalten_1 * kb + (this.spalten_1 - 1 | 0) * abstand)) / 2;
      return Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(x0 + (i % this.spalten_1 | 0) * (kb + abstand), 100.0 + 30 + (i / this.spalten_1 | 0) * (kh + abstand), kb, kh);
    }
    druck_pvy4qn_k$(x, y) {
      var tmp0 = get_indices_0(this.karten_1);
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var inductionVariable = tmp0.first_1;
        var last = tmp0.last_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'Memory.druck.<anonymous>' call
            var it = element;
            if (this.feld_o368e9_k$(it).contains_ow57vj_k$(x, y)) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
           while (!(element === last));
        tmp$ret$1 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var i = tmp;
      var k = this.karten_1.get_c1px32_k$(i);
      if (k.gefunden_1 || k.offen_1)
        return Unit_instance;
      if (this.zudeckenUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
        zudecken(this);
      }
      k.offen_1 = true;
      k.drehSeit_1 = this.w_1.zeit_1;
      if (k.motiv_1 < 100) {
        Klang_getInstance().tier_morhwm_k$(k.motiv_1);
      } else {
        Klang_getInstance().plop_fm1lvx_k$();
      }
      if (this.erste_1 < 0) {
        this.erste_1 = i;
        return Unit_instance;
      }
      this.zweite_1 = i;
      if (this.karten_1.get_c1px32_k$(this.erste_1).motiv_1 === k.motiv_1) {
        this.karten_1.get_c1px32_k$(this.erste_1).gefunden_1 = true;
        k.gefunden_1 = true;
        this.erste_1 = -1;
        this.zweite_1 = -1;
        var n = motivName(this, k.motiv_1);
        this.w_1.app_1.sag_7pp3ev_k$('Ein Paar!', n + ' und ' + n + ' geh\xF6ren zusammen.', get_AKZENT(), new Long(650, 0));
        var tmp2 = this.karten_1;
        var tmp$ret$2;
        $l$block_1: {
          // Inline function 'kotlin.collections.all' call
          var tmp_0;
          if (isInterface(tmp2, Collection)) {
            tmp_0 = tmp2.isEmpty_y1axqb_k$();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$2 = true;
            break $l$block_1;
          }
          var _iterator__ex2g4s = tmp2.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element_0 = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Memory.druck.<anonymous>' call
            if (!element_0.gefunden_1) {
              tmp$ret$2 = false;
              break $l$block_1;
            }
          }
          tmp$ret$2 = true;
        }
        if (tmp$ret$2) {
          this.w_1.geschafft_dcv0rr_k$(new Long(1400, 0));
        }
      } else {
        var tmp_1 = this;
        // Inline function 'kotlin.Long.plus' call
        tmp_1.zudeckenUm_1 = this.w_1.zeit_1.plus_gdf42y_k$(toLong(1400));
        if (!this.schonErklaert_1) {
          this.schonErklaert_1 = true;
          this.w_1.app_1.sag_7pp3ev_k$('Fast!', 'Merk dir, wo die Karten liegen.', get_AKZENT(), new Long(650, 0));
        }
      }
    }
    tick_24asd_k$() {
      if (this.zudeckenUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.w_1.zeit_1.compareTo_222nlo_k$(this.zudeckenUm_1) >= 0) {
        zudecken(this);
        return true;
      }
      var tmp;
      if (this.zudeckenUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
        tmp = true;
      } else {
        var tmp0 = this.karten_1;
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_0;
          if (isInterface(tmp0, Collection)) {
            tmp_0 = tmp0.isEmpty_y1axqb_k$();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Memory.tick.<anonymous>' call
            if (this.w_1.zeit_1.minus_eruey4_k$(element.drehSeit_1).compareTo_222nlo_k$(new Long(320, 0)) < 0) {
              tmp$ret$0 = true;
              break $l$block_0;
            }
          }
          tmp$ret$0 = false;
        }
        tmp = tmp$ret$0;
      }
      return tmp;
    }
    male_r79lvq_k$(g) {
      var iterator = this.karten_1.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i = index;
        index = index + 1 | 0;
        var k = iterator.next_20eer_k$();
        var r = this.feld_o368e9_k$(i);
        // Inline function 'kotlin.Long.div' call
        var t = this.w_1.zeit_1.minus_eruey4_k$(k.drehSeit_1).toDouble_ygsx0s_k$() / 240.0;
        var vorn = t >= 0.5 ? k.offen_1 : !k.offen_1;
        var tmp;
        if (t < 1) {
          // Inline function 'kotlin.math.abs' call
          var x = 1 - 2 * t;
          // Inline function 'kotlin.math.max' call
          var b = Math.abs(x);
          tmp = Math.max(0.04, b);
        } else {
          tmp = 1.0;
        }
        var quetsch = tmp;
        var b_0 = r.width_1;
        var h = r.height_1;
        var tmp6 = r.get_centerX_c9mbwa_k$();
        // Inline function 'lokal' call
        var cy = r.get_centerY_c9mbwb_k$();
        var alt = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(tmp6), numberToDouble(cy));
        if (!(0.0 === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(0.0));
        }
        if (!(1.0 === 1.0)) {
          g.scale_sr20cm_k$(1.0, 1.0);
        }
        // Inline function 'Memory.male.<anonymous>' call
        g.scale_sr20cm_k$(quetsch, 1.0);
        kasten(g, -b_0 / 2 + 2, -h / 2 + 6, b_0, h, 20, c(8018990, 40));
        if (vorn) {
          kasten(g, -b_0 / 2, -h / 2, b_0, h, 20, this.pastell_1.get_c1px32_k$(k.motiv_1 % this.pastell_1.get_size_woubt6_k$() | 0), k.gefunden_1 ? c(4431943) : get_TINTE(), k.gefunden_1 ? 6.0 : 3.0);
          // Inline function 'kotlin.math.min' call
          var tmp$ret$3 = Math.min(b_0, h);
          maleMotiv(this, g, k.motiv_1, tmp$ret$3 / 88);
        } else {
          kasten(g, -b_0 / 2, -h / 2, b_0, h, 20, new GradientPaint(0.0, -h / 2, c(8150261), 0.0, h / 2, c(5220584)), get_TINTE(), 3.0);
          kasten(g, -b_0 / 2 + 12, -h / 2 + 12, b_0 - 24, h - 24, 12, null, c(16777215, 120), 3.0);
          // Inline function 'kotlin.math.min' call
          var tmp_0 = Math.min(b_0, h) * 0.24;
          // Inline function 'kotlin.math.min' call
          var tmp$ret$5 = Math.min(b_0, h);
          form(g, stern(0.0, 0.0, tmp_0, tmp$ret$5 * 0.105), c(16765503), get_TINTE(), 2.5);
        }
        g.set_transform_jqh5mt_k$(alt);
      }
    }
    vorschau_qhr6wk_k$(g) {
      // Inline function 'lokal' call
      var grad = -8.0;
      var alt = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(-38), numberToDouble(6));
      if (!(grad === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(grad));
      }
      if (!(1.0 === 1.0)) {
        g.scale_sr20cm_k$(1.0, 1.0);
      }
      // Inline function 'Memory.vorschau.<anonymous>' call
      kasten(g, -44, -58, 88, 116, 12, new GradientPaint(0.0, -58.0, c(8150261), 0.0, 58.0, c(5220584)), get_TINTE(), 2.5);
      form(g, stern(0.0, 0.0, 22.0, 9.5), c(16765503), get_TINTE(), 2.0);
      g.set_transform_jqh5mt_k$(alt);
      // Inline function 'lokal' call
      var alt_0 = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(40), numberToDouble(-4));
      if (!(8.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(8.0));
      }
      if (!(1.0 === 1.0)) {
        g.scale_sr20cm_k$(1.0, 1.0);
      }
      // Inline function 'Memory.vorschau.<anonymous>' call
      kasten(g, -44, -58, 88, 116, 12, c(16771529), get_TINTE(), 2.5);
      tier(g, 0, 0, 0, 1.15);
      g.set_transform_jqh5mt_k$(alt_0);
    }
  }
  class Ballon {
    constructor(x0, y, tempo, farbe, phase, r) {
      this.x0__1 = x0;
      this.y_1 = y;
      this.tempo_1 = tempo;
      this.farbe_1 = farbe;
      this.phase_1 = phase;
      this.r_1 = r;
      this.geplatztSeit_1 = new Long(-1, -1);
      this.wackelSeit_1 = new Long(-1, -1);
    }
  }
  class Ballons extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Ballons platzen';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.ballons_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      this.ziel_1 = 0;
      this.getroffen_1 = 0;
      this.runde_1 = 0;
      this.naechsterUm_1 = new Long(0, 0);
      this.farbenLeicht_1 = listOf_0([0, 2, 4, 6]);
      this.farbenSchwer_1 = listOf_0([0, 1, 2, 4, 6, 7, 8]);
      this.wieWelche_1 = mapOf([to(0, 'roten'), to(1, 'orangen'), to(2, 'gelben'), to(4, 'gr\xFCnen'), to(6, 'blauen'), to(7, 'lila'), to(8, 'rosa')]);
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    get_proRunde_mco57s_k$() {
      return this.stufe_1 === 0 ? 5 : 6;
    }
    get_runden_j75b57_k$() {
      return this.stufe_1 === 0 ? 3 : 4;
    }
    start_fyv442_k$() {
      this.ballons_1.clear_j9egeb_k$();
      this.runde_1 = 0;
      this.ziel_1 = -1;
      this.naechsterUm_1 = this.w_1.zeit_1;
      var inductionVariable = 0;
      if (inductionVariable < 6)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          neuerBallon(this, 100.0 + 180 + this.w_1.zufall_1.nextDouble_s2xvfg_k$() * (700.0 - 200));
        }
         while (inductionVariable < 6);
      neueFarbe(this);
    }
    hilfe_qhdlc6_k$() {
      return this.w_1.app_1.sag$default_1sotp3_k$(get_PALETTE().get_c1px32_k$(this.ziel_1).name_1 + '!', 'Tipp auf alle ' + this.wieWelche_1.get_wei43m_k$(this.ziel_1) + ' Ballons!', get_PALETTE().get_c1px32_k$(this.ziel_1).farbe_1);
    }
    ort_pxu7ij_k$(b) {
      // Inline function 'kotlin.Long.div' call
      // Inline function 'kotlin.math.sin' call
      var x = this.w_1.zeit_1.toDouble_ygsx0s_k$() / 700.0 + b.phase_1;
      var tmp$ret$1 = Math.sin(x);
      return new Pair(b.x0__1 + 18 * tmp$ret$1, b.y_1);
    }
    tick_24asd_k$() {
      if (this.w_1.zeit_1.compareTo_222nlo_k$(this.naechsterUm_1) >= 0) {
        neuerBallon(this, 100.0 + 700.0 + 80);
        var tmp = this;
        var tmp0 = this.w_1.zeit_1;
        // Inline function 'kotlin.Long.plus' call
        var other = this.stufe_1 === 0 ? 850 : 620;
        var tmp2 = tmp0.plus_gdf42y_k$(toLong(other));
        // Inline function 'kotlin.Long.plus' call
        var other_0 = this.w_1.zufall_1.nextInt_kn2qxo_k$(300);
        tmp.naechsterUm_1 = tmp2.plus_gdf42y_k$(toLong(other_0));
      }
      var _iterator__ex2g4s = this.ballons_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var b = _iterator__ex2g4s.next_20eer_k$();
        if (b.geplatztSeit_1.compareTo_222nlo_k$(new Long(0, 0)) < 0) {
          b.y_1 = b.y_1 - b.tempo_1 * this.w_1.dt_1.toDouble_ygsx0s_k$() / 1000.0;
        }
      }
      removeAll(this.ballons_1, Ballons$tick$lambda(this));
      return true;
    }
    druck_pvy4qn_k$(x, y) {
      var _iterator__ex2g4s = reversed(this.ballons_1).iterator_jk1svi_k$();
      $l$loop_0: while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var b = _iterator__ex2g4s.next_20eer_k$();
        if (b.geplatztSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0)
          continue $l$loop_0;
        var _destruct__k2r9zo = this.ort_pxu7ij_k$(b);
        var bx = _destruct__k2r9zo.component1_7eebsc_k$();
        var by = _destruct__k2r9zo.component2_7eebsb_k$();
        var dx = (x - bx) / (b.r_1 * 0.95);
        var dy = (y - by) / (b.r_1 * 1.12);
        if (dx * dx + dy * dy > 1)
          continue $l$loop_0;
        if (b.farbe_1 === this.ziel_1) {
          b.geplatztSeit_1 = this.w_1.zeit_1;
          Klang_getInstance().plop_fm1lvx_k$();
          this.getroffen_1 = this.getroffen_1 + 1 | 0;
          if (this.getroffen_1 >= this.get_proRunde_mco57s_k$()) {
            this.runde_1 = this.runde_1 + 1 | 0;
            if (this.runde_1 >= this.get_runden_j75b57_k$()) {
              this.w_1.geschafft$default_weohyd_k$();
            } else {
              neueFarbe(this);
            }
          }
        } else {
          b.wackelSeit_1 = this.w_1.zeit_1;
          this.w_1.app_1.sag$default_1sotp3_k$('Das ist ' + get_PALETTE().get_c1px32_k$(b.farbe_1).name_1 + '.', 'Wir suchen ' + get_PALETTE().get_c1px32_k$(this.ziel_1).name_1 + '.', get_PALETTE().get_c1px32_k$(b.farbe_1).farbe_1);
        }
        return Unit_instance;
      }
    }
    male_r79lvq_k$(g) {
      var alt = g.get_clip_wok5uh_k$();
      g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(16.0, 100.0, 1568.0, 700.0, 52.0, 52.0));
      g.set_color_rdzxj6_k$(c(13626367));
      g.fill_miyyos_k$(Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(16.0, 100.0, 1568.0, 700.0));
      var _iterator__ex2g4s = listOf_0([to(300.0, 240.0), to(880.0, 190.0), to(1340.0, 330.0)]).iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
        var wx = _destruct__k2r9zo.component1_7eebsc_k$();
        var wy = _destruct__k2r9zo.component2_7eebsb_k$();
        form(g, wolkenForm(74.0).createTransformedArea_qcgt42_k$(Companion_instance_14.getTranslateInstance_5kljnx_k$(wx, wy)), get_WEISS(), null);
      }
      oval(g, 420, 100.0 + 700.0 + 190, 900, 270, c(10869894));
      oval(g, 1250, 100.0 + 700.0 + 210, 800, 280, c(8176732));
      var _iterator__ex2g4s_0 = this.ballons_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var b = _iterator__ex2g4s_0.next_20eer_k$();
        var _destruct__k2r9zo_0 = this.ort_pxu7ij_k$(b);
        var bx = _destruct__k2r9zo_0.component1_7eebsc_k$();
        var by = _destruct__k2r9zo_0.component2_7eebsb_k$();
        var farbe = get_PALETTE().get_c1px32_k$(b.farbe_1).farbe_1;
        if (b.geplatztSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
          // Inline function 'kotlin.Long.div' call
          var t = this.w_1.zeit_1.minus_eruey4_k$(b.geplatztSeit_1).toDouble_ygsx0s_k$() / 380.0;
          var inductionVariable = 0;
          if (inductionVariable < 10)
            do {
              var i = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              var a = 2 * 3.141592653589793 * i / 10;
              var tmp = b.r_1 * (0.5 + 1.3 * t);
              // Inline function 'kotlin.math.cos' call
              var tmp_0 = bx + tmp * Math.cos(a);
              var tmp_1 = b.r_1 * (0.5 + 1.3 * t);
              // Inline function 'kotlin.math.sin' call
              var tmp$ret$2 = Math.sin(a);
              kreis(g, tmp_0, by + tmp_1 * tmp$ret$2, 8 * (1 - t), farbe);
            }
             while (inductionVariable < 10);
        } else {
          var tmp_2;
          if (b.wackelSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.w_1.zeit_1.minus_eruey4_k$(b.wackelSeit_1).compareTo_222nlo_k$(new Long(480, 0)) < 0) {
            // Inline function 'kotlin.Long.div' call
            // Inline function 'kotlin.math.sin' call
            var x = this.w_1.zeit_1.minus_eruey4_k$(b.wackelSeit_1).toDouble_ygsx0s_k$() / 38.0;
            tmp_2 = 14 * Math.sin(x);
          } else {
            tmp_2 = 0.0;
          }
          var wackel = tmp_2;
          // Inline function 'lokal' call
          var alt_0 = g.get_transform_px941v_k$();
          g.translate_cys4vy_k$(numberToDouble(bx), numberToDouble(by));
          if (!(wackel === 0.0)) {
            g.rotate_9kbnph_k$(bogenmass(wackel));
          }
          if (!(1.0 === 1.0)) {
            g.scale_sr20cm_k$(1.0, 1.0);
          }
          // Inline function 'Ballons.male.<anonymous>' call
          maleBallon(this, g, b.r_1, farbe);
          g.set_transform_jqh5mt_k$(alt_0);
        }
      }
      g.set_clip_sfio55_k$(alt);
      kasten(g, 16.0 + 30, 100.0 + 24, 600, 78, 39, get_WEISS(), get_TINTE(), 3.0);
      text(g, 'Fang:', 16.0 + 60, 100.0 + 74, 28, get_TINTE());
      kreis(g, 16.0 + 178, 100.0 + 63, 25, get_PALETTE().get_c1px32_k$(this.ziel_1).farbe_1, get_TINTE(), 3.0);
      text(g, get_PALETTE().get_c1px32_k$(this.ziel_1).name_1, 16.0 + 216, 100.0 + 74, 28, get_TINTE(), true, 0, 150);
      var inductionVariable_0 = 0;
      var last = this.get_proRunde_mco57s_k$();
      if (inductionVariable_0 < last)
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          kreis(g, 16.0 + 400 + imul(i_0, 36), 100.0 + 63, 13, i_0 < this.getroffen_1 ? get_PALETTE().get_c1px32_k$(this.ziel_1).farbe_1 : c(14999766), get_TINTE(), 2.0);
        }
         while (inductionVariable_0 < last);
      kasten(g, 16.0 + 646, 100.0 + 38, 210, 50, 25, get_WEISS(), get_TINTE(), 3.0);
      var tmp12 = this.runde_1 + 1 | 0;
      // Inline function 'kotlin.math.min' call
      var b_0 = this.get_runden_j75b57_k$();
      var tmp$ret$5 = Math.min(tmp12, b_0);
      text(g, 'Runde ' + tmp$ret$5 + ' von ' + this.get_runden_j75b57_k$(), 16.0 + 751, 100.0 + 71, 21, get_TINTE(), true, 1, 180);
    }
    vorschau_qhr6wk_k$(g) {
      // Inline function 'lokal' call
      var grad = -10.0;
      var alt = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(-46), numberToDouble(0));
      if (!(grad === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(grad));
      }
      if (!(1.0 === 1.0)) {
        g.scale_sr20cm_k$(1.0, 1.0);
      }
      // Inline function 'Ballons.vorschau.<anonymous>' call
      maleBallon(this, g, 40.0, get_PALETTE().get_c1px32_k$(0).farbe_1);
      g.set_transform_jqh5mt_k$(alt);
      // Inline function 'lokal' call
      var alt_0 = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(44), numberToDouble(8));
      if (!(10.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(10.0));
      }
      if (!(1.0 === 1.0)) {
        g.scale_sr20cm_k$(1.0, 1.0);
      }
      // Inline function 'Ballons.vorschau.<anonymous>' call
      maleBallon(this, g, 40.0, get_PALETTE().get_c1px32_k$(6).farbe_1);
      g.set_transform_jqh5mt_k$(alt_0);
      // Inline function 'lokal' call
      var alt_1 = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(0), numberToDouble(-34));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(1.0 === 1.0)) {
        g.scale_sr20cm_k$(1.0, 1.0);
      }
      // Inline function 'Ballons.vorschau.<anonymous>' call
      maleBallon(this, g, 44.0, get_PALETTE().get_c1px32_k$(2).farbe_1);
      g.set_transform_jqh5mt_k$(alt_1);
    }
  }
  class Tierstimmen extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Tierstimmen raten';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.wahl_1 = emptyList();
      this.richtig_1 = 0;
      this.runde_1 = 0;
      this.runden_1 = 5;
      this.letztes_1 = -1;
      this.richtigSeit_1 = new Long(-1, -1);
      this.weiterUm_1 = new Long(-1, -1);
      this.falschSeit_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
      this.hinweis_1 = false;
      this.lautsprecher_1 = new Pair(16.0 + 1568.0 / 2, 100.0 + 132);
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    start_fyv442_k$() {
      this.runde_1 = 0;
      this.letztes_1 = -1;
      neueRunde(this, true);
    }
    hilfe_qhdlc6_k$() {
      Klang_getInstance().tier_morhwm_k$(this.richtig_1);
      this.w_1.app_1.sag_7pp3ev_k$('Wer macht so?', 'H\xF6r gut zu und tipp auf das richtige Tier.', get_AKZENT(), new Long(750, 0));
    }
    karte_9sbfrp_k$(i) {
      var n = this.wahl_1.get_size_woubt6_k$();
      var b = 250.0;
      var abstand = 24.0;
      var x0 = 16.0 + (1568.0 - (n * b + (n - 1 | 0) * abstand)) / 2;
      return Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(x0 + i * (b + abstand), 100.0 + 362, b, 300.0);
    }
    druck_pvy4qn_k$(x, y) {
      if (this.weiterUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0)
        return Unit_instance;
      var tmp0 = x - this.lautsprecher_1.first_1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = y - this.lautsprecher_1.second_1;
      if (hypot(tmp0, y_0) < 92) {
        Klang_getInstance().tier_morhwm_k$(this.richtig_1);
        return Unit_instance;
      }
      var tmp2 = get_indices_0(this.wahl_1);
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var inductionVariable = tmp2.first_1;
        var last = tmp2.last_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'Tierstimmen.druck.<anonymous>' call
            var it = element;
            if (this.karte_9sbfrp_k$(it).contains_ow57vj_k$(x, y)) {
              tmp$ret$2 = element;
              break $l$block;
            }
          }
           while (!(element === last));
        tmp$ret$2 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$2;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var i = tmp;
      var tier = this.wahl_1.get_c1px32_k$(i);
      if (tier === this.richtig_1) {
        this.richtigSeit_1 = this.w_1.zeit_1;
        var tmp_0 = this;
        // Inline function 'kotlin.Long.plus' call
        tmp_0.weiterUm_1 = this.w_1.zeit_1.plus_gdf42y_k$(toLong(1900));
        Klang_getInstance().ding_oqffam_k$();
        this.w_1.app_1.sag_7pp3ev_k$('Richtig!', 'Das war ' + get_ARTIKEL().get_c1px32_k$(tier) + ' ' + get_TIERE().get_c1px32_k$(tier).name_1 + '.', get_AKZENT(), new Long(300, 0));
      } else {
        var tmp6 = this.falschSeit_1;
        // Inline function 'kotlin.collections.set' call
        var value = this.w_1.zeit_1;
        tmp6.put_4fpzoq_k$(tier, value);
        this.hinweis_1 = true;
        this.w_1.app_1.sag$default_1sotp3_k$('Das ist ' + get_ARTIKEL().get_c1px32_k$(tier) + ' ' + get_TIERE().get_c1px32_k$(tier).name_1 + '.', 'Das gesuchte Tier ' + get_RAETSEL().get_c1px32_k$(this.richtig_1));
      }
    }
    tick_24asd_k$() {
      if (this.weiterUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.w_1.zeit_1.compareTo_222nlo_k$(this.weiterUm_1) >= 0) {
        this.weiterUm_1 = new Long(-1, -1);
        this.runde_1 = this.runde_1 + 1 | 0;
        if (this.runde_1 >= this.runden_1) {
          this.w_1.geschafft_dcv0rr_k$(new Long(0, 0));
        } else {
          neueRunde(this, false);
        }
        return true;
      }
      var tmp;
      if (this.richtigSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
        tmp = true;
      } else {
        var tmp0 = this.falschSeit_1.get_values_ksazhn_k$();
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_0;
          if (isInterface(tmp0, Collection)) {
            tmp_0 = tmp0.isEmpty_y1axqb_k$();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Tierstimmen.tick.<anonymous>' call
            if (this.w_1.zeit_1.minus_eruey4_k$(element).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
              tmp$ret$0 = true;
              break $l$block_0;
            }
          }
          tmp$ret$0 = false;
        }
        tmp = tmp$ret$0;
      }
      return tmp;
    }
    male_r79lvq_k$(g) {
      var inductionVariable = 0;
      var last = this.runden_1;
      if (inductionVariable < last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var cx = 16.0 + 60 + imul(i, 44);
          kreis(g, cx, 100.0 + 56, 15, i < this.runde_1 ? c(4431943) : c(15591386), i === this.runde_1 ? get_AKZENT() : get_TINTE(), i === this.runde_1 ? 4.0 : 2.0);
        }
         while (inductionVariable < last);
      var _destruct__k2r9zo = this.lautsprecher_1;
      var lx = _destruct__k2r9zo.component1_7eebsc_k$();
      var ly = _destruct__k2r9zo.component2_7eebsb_k$();
      kreis(g, lx, ly + 5, 80, c(8018990, 40));
      kreis(g, lx, ly, 80, c(16765503), get_TINTE(), 4.0);
      // Inline function 'lokal' call
      var cx_0 = lx - 4;
      var alt = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(cx_0), numberToDouble(ly));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(3.6 === 1.0)) {
        g.scale_sr20cm_k$(3.6, 3.6);
      }
      // Inline function 'Tierstimmen.male.<anonymous>' call
      leistenBild(g, 6, 0.0, 0.0, get_TINTE());
      g.set_transform_jqh5mt_k$(alt);
      text(g, 'Noch mal h\xF6ren', lx, ly + 122, 24, get_TINTE(), true, 1);
      if (this.hinweis_1) {
        text(g, 'Das gesuchte Tier ' + get_RAETSEL().get_c1px32_k$(this.richtig_1), lx, ly + 168, 26, get_AKZENT(), true, 1, 1400);
      }
      var iterator = this.wahl_1.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i_0 = index;
        index = index + 1 | 0;
        var tier_0 = iterator.next_20eer_k$();
        var r = this.karte_9sbfrp_k$(i_0);
        var falsch = this.falschSeit_1.get_wei43m_k$(tier_0);
        var tmp;
        if (!(falsch == null) && this.w_1.zeit_1.minus_eruey4_k$(falsch).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
          // Inline function 'kotlin.Long.div' call
          // Inline function 'kotlin.math.sin' call
          var x = this.w_1.zeit_1.minus_eruey4_k$(falsch).toDouble_ygsx0s_k$() / 34.0;
          tmp = 10 * Math.sin(x);
        } else {
          tmp = 0.0;
        }
        var schuettel = tmp;
        var getroffen = tier_0 === this.richtig_1 && this.richtigSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0;
        var tmp_0;
        if (getroffen) {
          // Inline function 'kotlin.Long.div' call
          // Inline function 'kotlin.math.sin' call
          var x_0 = this.w_1.zeit_1.minus_eruey4_k$(this.richtigSeit_1).toDouble_ygsx0s_k$() / 160.0;
          // Inline function 'kotlin.math.abs' call
          var x_1 = Math.sin(x_0);
          tmp_0 = 1 + 0.06 * Math.abs(x_1);
        } else {
          tmp_0 = 1.0;
        }
        var puls = tmp_0;
        var tmp13 = r.get_centerX_c9mbwa_k$() + schuettel;
        // Inline function 'lokal' call
        var cy = r.get_centerY_c9mbwb_k$();
        var alt_0 = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(tmp13), numberToDouble(cy));
        if (!(0.0 === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(0.0));
        }
        if (!(puls === 1.0)) {
          g.scale_sr20cm_k$(puls, puls);
        }
        // Inline function 'Tierstimmen.male.<anonymous>' call
        kasten(g, -123, -144, 250, 300, 24, c(8018990, 40));
        kasten(g, -125, -150, 250, 300, 24, getroffen ? c(14939868) : c(16775662), getroffen ? c(4431943) : get_TINTE(), getroffen ? 7.0 : 3.0);
        tier(g, tier_0, 0, -26, 2.6);
        text(g, get_TIERE().get_c1px32_k$(tier_0).name_1, 0, 126, 22, get_TINTE(), true, 1, 230);
        g.set_transform_jqh5mt_k$(alt_0);
      }
    }
    vorschau_qhr6wk_k$(g) {
      kreis(g, -36, -6, 46, c(16765503), get_TINTE(), 3.0);
      // Inline function 'lokal' call
      var alt = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(-39), numberToDouble(-6));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(2.2 === 1.0)) {
        g.scale_sr20cm_k$(2.2, 2.2);
      }
      // Inline function 'Tierstimmen.vorschau.<anonymous>' call
      leistenBild(g, 6, 0.0, 0.0, get_TINTE());
      g.set_transform_jqh5mt_k$(alt);
      tier(g, 4, 48, 22, 1.25);
      text(g, '?', 58, -34, 54, get_AKZENT(), true, 1);
    }
  }
  class Teil {
    constructor(spalte, zeile, x, y) {
      this.spalte_1 = spalte;
      this.zeile_1 = zeile;
      this.x_1 = x;
      this.y_1 = y;
      this.fest_1 = false;
    }
  }
  class Companion_16 {
    constructor() {
      Companion_instance_16 = this;
      this.PB_1 = 780.0;
      this.PH_1 = 489.0;
      var tmp = this;
      tmp.szenen$delegate_1 = lazy(Puzzle$Companion$szenen$delegate$lambda);
    }
    get_szenen_jqsd1e_k$() {
      var tmp0 = this.szenen$delegate_1;
      // Inline function 'kotlin.getValue' call
      szenen$factory();
      return tmp0.get_value_j01efc_k$();
    }
  }
  class Puzzle extends Spiel {
    constructor(w) {
      Companion_getInstance_16();
      super(w);
      this.name_1 = 'Puzzle';
      this.stufen_1 = listOf_0(['4 Teile', '9 Teile', '16 Teile']);
      this.phase_1 = 0;
      this.auswahl_1 = emptyList();
      this.teile_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      this.bild_1 = null;
      this.griff_1 = null;
      this.gx_1 = 0.0;
      this.gy_1 = 0.0;
      this.brettX_1 = 16.0 + 50;
      this.brettY_1 = 100.0 + 110;
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    get_n_1mhr5x_k$() {
      return this.stufe_1 + 2 | 0;
    }
    get_teilB_iz0apx_k$() {
      return 780.0 / this.get_n_1mhr5x_k$();
    }
    get_teilH_iz0aq3_k$() {
      return 489.0 / this.get_n_1mhr5x_k$();
    }
    start_fyv442_k$() {
      this.phase_1 = 0;
      this.griff_1 = null;
      var eintraege = take(Speicher_getInstance().bilder_myzlsk_k$(), 5);
      // Inline function 'kotlin.arrayOfNulls' call
      var size = eintraege.get_size_woubt6_k$();
      var eigene = fillArrayVal(Array(size), null);
      this.auswahl_1 = Companion_getInstance_16().get_szenen_jqsd1e_k$();
      var iterator = eintraege.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i = index;
        index = index + 1 | 0;
        var e = iterator.next_20eer_k$();
        var tmp = Speicher_getInstance();
        tmp.lade_vum060_k$(e, Puzzle$start$lambda(eigene, i, this));
      }
      this.hilfe_qhdlc6_k$();
    }
    hilfe_qhdlc6_k$() {
      if (this.phase_1 === 0) {
        this.w_1.app_1.sag$default_1sotp3_k$('Puzzle', 'Welches Bild m\xF6chtest du puzzeln?');
      } else {
        this.w_1.app_1.sag$default_1sotp3_k$("Los geht's!", 'Zieh die Teile an ihren Platz.');
      }
    }
    stufeGeaendert_pss3is_k$() {
      if (this.phase_1 === 1 && !(this.bild_1 == null)) {
        mische(this);
      } else {
        this.start_fyv442_k$();
      }
    }
    wahlFeld_5bb8kt_k$(i) {
      return Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(16.0 + 62 + imul(i % 4 | 0, 368), 100.0 + 150 + imul(i / 4 | 0, 262), 340.0, 213.0);
    }
    zielX_1le5rl_k$(t) {
      return this.brettX_1 + t.spalte_1 * this.get_teilB_iz0apx_k$();
    }
    zielY_wrbn7y_k$(t) {
      return this.brettY_1 + t.zeile_1 * this.get_teilH_iz0aq3_k$();
    }
    druck_pvy4qn_k$(x, y) {
      if (this.phase_1 === 0) {
        var tmp0 = get_indices_0(this.auswahl_1);
        var tmp$ret$1;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var inductionVariable = tmp0.first_1;
          var last = tmp0.last_1;
          if (inductionVariable <= last)
            do {
              var element = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              // Inline function 'Puzzle.druck.<anonymous>' call
              var it = element;
              if (this.wahlFeld_5bb8kt_k$(it).contains_ow57vj_k$(x, y)) {
                tmp$ret$1 = element;
                break $l$block;
              }
            }
             while (!(element === last));
          tmp$ret$1 = null;
        }
        var tmp0_elvis_lhs = tmp$ret$1;
        var tmp;
        if (tmp0_elvis_lhs == null) {
          return Unit_instance;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var i = tmp;
        this.bild_1 = this.auswahl_1.get_c1px32_k$(i);
        mische(this);
        return Unit_instance;
      }
      var tmp2 = this.teile_1;
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.lastOrNull' call
        var iterator = tmp2.listIterator_70e65o_k$(tmp2.get_size_woubt6_k$());
        while (iterator.hasPrevious_qh0629_k$()) {
          var element_0 = iterator.previous_l2dfd5_k$();
          // Inline function 'Puzzle.druck.<anonymous>' call
          if (!element_0.fest_1 && x >= element_0.x_1 && x < element_0.x_1 + this.get_teilB_iz0apx_k$() && y >= element_0.y_1 && y < element_0.y_1 + this.get_teilH_iz0aq3_k$()) {
            tmp$ret$3 = element_0;
            break $l$block_0;
          }
        }
        tmp$ret$3 = null;
      }
      var tmp1_elvis_lhs = tmp$ret$3;
      var tmp_0;
      if (tmp1_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      var t = tmp_0;
      this.teile_1.remove_cedx0m_k$(t);
      this.teile_1.add_utx5q5_k$(t);
      this.griff_1 = t;
      this.gx_1 = x - t.x_1;
      this.gy_1 = y - t.y_1;
    }
    zieh_bu9im6_k$(x, y) {
      var tmp0_elvis_lhs = this.griff_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var t = tmp;
      t.x_1 = coerceIn_1(x - this.gx_1, 16.0 + 4, 16.0 + 1568.0 - this.get_teilB_iz0apx_k$() - 4);
      t.y_1 = coerceIn_1(y - this.gy_1, 100.0 + 4, 100.0 + 700.0 - this.get_teilH_iz0aq3_k$() - 4);
    }
    los_ccy7wg_k$() {
      var tmp0_elvis_lhs = this.griff_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var t = tmp;
      this.griff_1 = null;
      var tmp0 = t.x_1 - this.zielX_1le5rl_k$(t);
      // Inline function 'kotlin.math.hypot' call
      var y = t.y_1 - this.zielY_wrbn7y_k$(t);
      var tmp_0 = hypot(tmp0, y);
      // Inline function 'kotlin.math.max' call
      var b = this.get_teilB_iz0apx_k$() * 0.24;
      if (tmp_0 < Math.max(44.0, b)) {
        t.x_1 = this.zielX_1le5rl_k$(t);
        t.y_1 = this.zielY_wrbn7y_k$(t);
        t.fest_1 = true;
        this.teile_1.remove_cedx0m_k$(t);
        this.teile_1.add_dl6gt3_k$(0, t);
        Klang_getInstance().plop_fm1lvx_k$();
        var tmp4 = this.teile_1;
        var tmp$ret$2;
        $l$block_0: {
          // Inline function 'kotlin.collections.all' call
          var tmp_1;
          if (isInterface(tmp4, Collection)) {
            tmp_1 = tmp4.isEmpty_y1axqb_k$();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$2 = true;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp4.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Puzzle.los.<anonymous>' call
            if (!element.fest_1) {
              tmp$ret$2 = false;
              break $l$block_0;
            }
          }
          tmp$ret$2 = true;
        }
        if (tmp$ret$2) {
          Klang_getInstance().glitzer_dmx3i1_k$();
          this.w_1.geschafft_dcv0rr_k$(new Long(1000, 0));
        }
      }
    }
    tick_24asd_k$() {
      return !(this.griff_1 == null);
    }
    male_r79lvq_k$(g) {
      if (this.phase_1 === 0) {
        text(g, 'Welches Bild m\xF6chtest du puzzeln?', 800, 100.0 + 92, 36, get_TINTE(), true, 1);
        var iterator = this.auswahl_1.iterator_jk1svi_k$();
        var index = 0;
        while (iterator.hasNext_bitz1p_k$()) {
          var i = index;
          index = index + 1 | 0;
          var b = iterator.next_20eer_k$();
          var r = this.wahlFeld_5bb8kt_k$(i);
          kasten(g, r.x_1 + 2, r.y_1 + 6, r.width_1, r.height_1, 18, c(8018990, 50));
          var alt = g.get_clip_wok5uh_k$();
          g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(r.x_1, r.y_1, r.width_1, r.height_1, 36.0, 36.0));
          g.drawImage_623t7i_k$(b, numberToInt(r.x_1), numberToInt(r.y_1), numberToInt(r.width_1), numberToInt(r.height_1), null);
          g.set_clip_sfio55_k$(alt);
          kasten(g, r.x_1, r.y_1, r.width_1, r.height_1, 18, null, get_TINTE(), 3.5);
        }
        return Unit_instance;
      }
      var tmp0_elvis_lhs = this.bild_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var b_0 = tmp;
      var tmp0 = this.teile_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.isEmpty_y1axqb_k$();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'Puzzle.male.<anonymous>' call
          if (!element.fest_1) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      var fertig = tmp$ret$0;
      kasten(g, this.brettX_1 - 10, this.brettY_1 - 10, 780.0 + 20, 489.0 + 20, 14, c(15721679), get_TINTE(), 3.0);
      g.set_color_rdzxj6_k$(get_WEISS());
      g.fill_miyyos_k$(Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(this.brettX_1, this.brettY_1, 780.0, 489.0));
      if (!fertig) {
        var vorher = g.composite_1;
        g.composite_1 = Companion_getInstance_11().SrcOver_1.derive_mv4q29_k$(listOf_0([0.3, 0.22, 0.14]).get_c1px32_k$(this.stufe_1));
        g.drawImage_y4oraa_k$(b_0, numberToInt(this.brettX_1), numberToInt(this.brettY_1), null);
        g.composite_1 = vorher;
        var inductionVariable = 1;
        var last = this.get_n_1mhr5x_k$();
        if (inductionVariable < last)
          do {
            var i_0 = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            linie(g, this.brettX_1 + i_0 * this.get_teilB_iz0apx_k$(), this.brettY_1, this.brettX_1 + i_0 * this.get_teilB_iz0apx_k$(), this.brettY_1 + 489.0, c(2827584, 70), 2.0);
            linie(g, this.brettX_1, this.brettY_1 + i_0 * this.get_teilH_iz0aq3_k$(), this.brettX_1 + 780.0, this.brettY_1 + i_0 * this.get_teilH_iz0aq3_k$(), c(2827584, 70), 2.0);
          }
           while (inductionVariable < last);
        text(g, 'Zieh die Teile an ihren Platz.', this.brettX_1, this.brettY_1 - 34, 24, get_TINTE_HELL());
      }
      var _iterator__ex2g4s_0 = this.teile_1.iterator_jk1svi_k$();
      $l$loop: while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var t = _iterator__ex2g4s_0.next_20eer_k$();
        if (t.fest_1) {
          maleTeil(this, g, t, b_0);
          continue $l$loop;
        }
        var gehalten = t === this.griff_1;
        kasten(g, t.x_1 + (gehalten ? 8 : 3), t.y_1 + (gehalten ? 12 : 5), this.get_teilB_iz0apx_k$(), this.get_teilH_iz0aq3_k$(), 4, c(1774656, gehalten ? 70 : 45));
        maleTeil(this, g, t, b_0);
        kasten(g, t.x_1, t.y_1, this.get_teilB_iz0apx_k$(), this.get_teilH_iz0aq3_k$(), 3, null, get_WEISS(), 5.0);
        kasten(g, t.x_1, t.y_1, this.get_teilB_iz0apx_k$(), this.get_teilH_iz0aq3_k$(), 3, null, get_TINTE(), 1.6);
      }
    }
    vorschau_qhr6wk_k$(g) {
      var farben = listOf_0([c(5227511), c(16765503), c(8176732), c(16748465)]);
      var inductionVariable = 0;
      if (inductionVariable < 4)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var x = -62.0 + imul(i % 2 | 0, 62);
          var y = -50.0 + imul(i / 2 | 0, 50);
          if (i === 3) {
            var tmp1 = x + 31 + 16;
            // Inline function 'lokal' call
            var cy = y + 25 + 14;
            var alt = g.get_transform_px941v_k$();
            g.translate_cys4vy_k$(numberToDouble(tmp1), numberToDouble(cy));
            if (!(14.0 === 0.0)) {
              g.rotate_9kbnph_k$(bogenmass(14.0));
            }
            if (!(1.0 === 1.0)) {
              g.scale_sr20cm_k$(1.0, 1.0);
            }
            // Inline function 'Puzzle.vorschau.<anonymous>' call
            kasten(g, -31, -25, 62, 50, 5, farben.get_c1px32_k$(i), get_TINTE(), 2.5);
            g.set_transform_jqh5mt_k$(alt);
          } else {
            kasten(g, x, y, 62, 50, 5, farben.get_c1px32_k$(i), get_TINTE(), 2.5);
          }
        }
         while (inductionVariable < 4);
      kreis(g, -30, -24, 9, c(16774557));
    }
  }
  class Platz {
    constructor(x, y, art) {
      this.x_1 = x;
      this.y_1 = y;
      this.art_1 = art;
    }
  }
  class Tier {
    constructor(nr, platz) {
      this.nr_1 = nr;
      this.platz_1 = platz;
      this.gefundenSeit_1 = new Long(-1, -1);
      this.wackelSeit_1 = new Long(-1, -1);
    }
  }
  class Versteck extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Versteckspiel';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.plaetze_1 = listOf_0([new Platz(16.0 + 190, 100.0 + 490, 0), new Platz(16.0 + 450, 100.0 + 400, 1), new Platz(16.0 + 720, 100.0 + 520, 2), new Platz(16.0 + 990, 100.0 + 390, 3), new Platz(16.0 + 1250, 100.0 + 510, 0), new Platz(16.0 + 1440, 100.0 + 370, 1)]);
      this.tiere_1 = emptyList();
      this.reihenfolge_1 = emptyList();
      this.dran_1 = 0;
      this.weiterUm_1 = new Long(-1, -1);
      this.leerSeit_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    get_gesucht_uz2e_k$() {
      var tmp = this.tiere_1;
      var tmp_0 = this.reihenfolge_1;
      var tmp0 = this.dran_1;
      // Inline function 'kotlin.math.min' call
      var b = this.reihenfolge_1.get_size_woubt6_k$() - 1 | 0;
      var tmp$ret$0 = Math.min(tmp0, b);
      return tmp.get_c1px32_k$(tmp_0.get_c1px32_k$(tmp$ret$0));
    }
    start_fyv442_k$() {
      var n = this.stufe_1 === 0 ? 3 : 5;
      var orte = take(shuffled_0(get_indices_0(this.plaetze_1), this.w_1.zufall_1), n);
      var arten = take(shuffled_0(numberRangeToNumber(0, 7), this.w_1.zufall_1), n);
      var tmp = this;
      // Inline function 'kotlin.collections.map' call
      var this_0 = get_indices_0(orte);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
      var inductionVariable = this_0.first_1;
      var last = this_0.last_1;
      if (inductionVariable <= last)
        do {
          var item = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'Versteck.start.<anonymous>' call
          var it = item;
          var tmp$ret$0 = new Tier(arten.get_c1px32_k$(it), orte.get_c1px32_k$(it));
          destination.add_utx5q5_k$(tmp$ret$0);
        }
         while (!(item === last));
      tmp.tiere_1 = destination;
      this.reihenfolge_1 = shuffled_0(get_indices_0(this.tiere_1), this.w_1.zufall_1);
      this.dran_1 = 0;
      this.weiterUm_1 = new Long(-1, -1);
      this.leerSeit_1.clear_j9egeb_k$();
      this.hilfe_qhdlc6_k$();
    }
    hilfe_qhdlc6_k$() {
      return this.w_1.app_1.sag$default_1sotp3_k$('Wo ist ' + get_ARTIKEL().get_c1px32_k$(this.get_gesucht_uz2e_k$().nr_1) + ' ' + get_TIERE().get_c1px32_k$(this.get_gesucht_uz2e_k$().nr_1).name_1 + '?', 'Schau genau hin und tipp auf das Tier.');
    }
    ort_20p199_k$(t) {
      var p = this.plaetze_1.get_c1px32_k$(t.platz_1);
      var versteckt = p.y_1 + (this.stufe_1 === 0 ? -8 : 22);
      if (t.gefundenSeit_1.compareTo_222nlo_k$(new Long(0, 0)) < 0)
        return new Pair(p.x_1, versteckt);
      // Inline function 'kotlin.Long.div' call
      // Inline function 'kotlin.math.min' call
      var b = this.w_1.zeit_1.minus_eruey4_k$(t.gefundenSeit_1).toDouble_ygsx0s_k$() / 380.0;
      var f = Math.min(1.0, b);
      var tmp;
      if (f < 1) {
        // Inline function 'kotlin.math.sin' call
        var x = f * 3.141592653589793;
        tmp = -40 * Math.sin(x);
      } else {
        tmp = 0.0;
      }
      var huepf = tmp;
      return new Pair(p.x_1, versteckt + (p.y_1 - 74 - versteckt) * f + huepf);
    }
    druck_pvy4qn_k$(x, y) {
      if (this.weiterUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0)
        return Unit_instance;
      var tmp0 = get_indices_0(this.plaetze_1);
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var inductionVariable = tmp0.first_1;
        var last = tmp0.last_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'Versteck.druck.<anonymous>' call
            var it = element;
            var p = this.plaetze_1.get_c1px32_k$(it);
            if (x > p.x_1 - 120 && x < p.x_1 + 120 && y > p.y_1 - 100 && y < p.y_1 + 150) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
           while (!(element === last));
        tmp$ret$1 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var i = tmp;
      var tmp2 = this.tiere_1;
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp2.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element_0 = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'Versteck.druck.<anonymous>' call
          if (element_0.platz_1 === i && element_0.gefundenSeit_1.compareTo_222nlo_k$(new Long(0, 0)) < 0) {
            tmp$ret$3 = element_0;
            break $l$block_0;
          }
        }
        tmp$ret$3 = null;
      }
      var t = tmp$ret$3;
      if (t == null) {
        var tmp4 = this.tiere_1;
        var tmp$ret$4;
        $l$block_2: {
          // Inline function 'kotlin.collections.none' call
          var tmp_0;
          if (isInterface(tmp4, Collection)) {
            tmp_0 = tmp4.isEmpty_y1axqb_k$();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$4 = true;
            break $l$block_2;
          }
          var _iterator__ex2g4s_0 = tmp4.iterator_jk1svi_k$();
          while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
            var element_1 = _iterator__ex2g4s_0.next_20eer_k$();
            // Inline function 'Versteck.druck.<anonymous>' call
            if (element_1.platz_1 === i) {
              tmp$ret$4 = false;
              break $l$block_2;
            }
          }
          tmp$ret$4 = true;
        }
        if (tmp$ret$4) {
          var tmp6 = this.leerSeit_1;
          // Inline function 'kotlin.collections.set' call
          var value = this.w_1.zeit_1;
          tmp6.put_4fpzoq_k$(i, value);
          this.w_1.app_1.sag$default_1sotp3_k$('Hier ist niemand.', 'Such weiter!');
        }
        return Unit_instance;
      }
      if (t === this.get_gesucht_uz2e_k$()) {
        t.gefundenSeit_1 = this.w_1.zeit_1;
        var tmp_1 = this;
        // Inline function 'kotlin.Long.plus' call
        tmp_1.weiterUm_1 = this.w_1.zeit_1.plus_gdf42y_k$(toLong(1900));
        Klang_getInstance().tier_morhwm_k$(t.nr_1);
        this.w_1.app_1.sag_7pp3ev_k$('Gefunden!', 'Da ist ' + get_ARTIKEL().get_c1px32_k$(t.nr_1) + ' ' + get_TIERE().get_c1px32_k$(t.nr_1).name_1 + '.', get_AKZENT(), new Long(650, 0));
      } else {
        t.wackelSeit_1 = this.w_1.zeit_1;
        this.w_1.app_1.sag$default_1sotp3_k$('Das ist ' + get_ARTIKEL().get_c1px32_k$(t.nr_1) + ' ' + get_TIERE().get_c1px32_k$(t.nr_1).name_1 + '.', 'Wir suchen ' + get_TIER_WEN().get_c1px32_k$(this.get_gesucht_uz2e_k$().nr_1) + '.');
      }
    }
    tick_24asd_k$() {
      if (this.weiterUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.w_1.zeit_1.compareTo_222nlo_k$(this.weiterUm_1) >= 0) {
        this.weiterUm_1 = new Long(-1, -1);
        this.dran_1 = this.dran_1 + 1 | 0;
        if (this.dran_1 >= this.tiere_1.get_size_woubt6_k$()) {
          this.w_1.geschafft_dcv0rr_k$(new Long(200, 0));
        } else {
          this.hilfe_qhdlc6_k$();
        }
        return true;
      }
      var tmp;
      var tmp_0;
      if (this.weiterUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
        tmp_0 = true;
      } else {
        var tmp0 = this.tiere_1;
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_1;
          if (isInterface(tmp0, Collection)) {
            tmp_1 = tmp0.isEmpty_y1axqb_k$();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Versteck.tick.<anonymous>' call
            if (this.w_1.zeit_1.minus_eruey4_k$(element.wackelSeit_1).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
              tmp$ret$0 = true;
              break $l$block_0;
            }
          }
          tmp$ret$0 = false;
        }
        tmp_0 = tmp$ret$0;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        var tmp2 = this.leerSeit_1.get_values_ksazhn_k$();
        var tmp$ret$2;
        $l$block_2: {
          // Inline function 'kotlin.collections.any' call
          var tmp_2;
          if (isInterface(tmp2, Collection)) {
            tmp_2 = tmp2.isEmpty_y1axqb_k$();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$2 = false;
            break $l$block_2;
          }
          var _iterator__ex2g4s_0 = tmp2.iterator_jk1svi_k$();
          while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
            var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
            // Inline function 'Versteck.tick.<anonymous>' call
            if (this.w_1.zeit_1.minus_eruey4_k$(element_0).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
              tmp$ret$2 = true;
              break $l$block_2;
            }
          }
          tmp$ret$2 = false;
        }
        tmp = tmp$ret$2;
      }
      return tmp;
    }
    male_r79lvq_k$(g) {
      var alt = g.get_clip_wok5uh_k$();
      g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(16.0, 100.0, 1568.0, 700.0, 52.0, 52.0));
      wiesenGrund(g);
      var iterator = this.plaetze_1.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i = index;
        index = index + 1 | 0;
        var p = iterator.next_20eer_k$();
        var tmp0 = this.tiere_1;
        var tmp$ret$1;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Versteck.male.<anonymous>' call
            if (element.platz_1 === i) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
          tmp$ret$1 = null;
        }
        var t = tmp$ret$1;
        if (!(t == null)) {
          var _destruct__k2r9zo = this.ort_20p199_k$(t);
          var tx = _destruct__k2r9zo.component1_7eebsc_k$();
          var ty = _destruct__k2r9zo.component2_7eebsb_k$();
          var tmp;
          if (this.w_1.zeit_1.minus_eruey4_k$(t.wackelSeit_1).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
            // Inline function 'kotlin.Long.div' call
            // Inline function 'kotlin.math.sin' call
            var x = this.w_1.zeit_1.minus_eruey4_k$(t.wackelSeit_1).toDouble_ygsx0s_k$() / 36.0;
            tmp = 9 * Math.sin(x);
          } else {
            tmp = 0.0;
          }
          var wackel = tmp;
          // Inline function 'lokal' call
          var alt_0 = g.get_transform_px941v_k$();
          g.translate_cys4vy_k$(numberToDouble(tx), numberToDouble(ty));
          if (!(wackel === 0.0)) {
            g.rotate_9kbnph_k$(bogenmass(wackel));
          }
          if (!(1.0 === 1.0)) {
            g.scale_sr20cm_k$(1.0, 1.0);
          }
          // Inline function 'Versteck.male.<anonymous>' call
          tier(g, t.nr_1, 0, 0, 2.0);
          g.set_transform_jqh5mt_k$(alt_0);
        }
        var leer = this.leerSeit_1.get_wei43m_k$(i);
        var tmp_0;
        if (!(leer == null) && this.w_1.zeit_1.minus_eruey4_k$(leer).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
          // Inline function 'kotlin.Long.div' call
          // Inline function 'kotlin.math.sin' call
          var x_0 = this.w_1.zeit_1.minus_eruey4_k$(leer).toDouble_ygsx0s_k$() / 34.0;
          tmp_0 = 7 * Math.sin(x_0);
        } else {
          tmp_0 = 0.0;
        }
        var schuettel = tmp_0;
        var tmp14 = p.x_1 + schuettel;
        // Inline function 'lokal' call
        var cy = p.y_1;
        var alt_1 = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(tmp14), numberToDouble(cy));
        if (!(0.0 === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(0.0));
        }
        if (!(1.0 === 1.0)) {
          g.scale_sr20cm_k$(1.0, 1.0);
        }
        // Inline function 'Versteck.male.<anonymous>' call
        maleDeckung(this, g, p.art_1);
        g.set_transform_jqh5mt_k$(alt_1);
      }
      g.set_clip_sfio55_k$(alt);
      var gs = this.get_gesucht_uz2e_k$();
      kasten(g, 16.0 + 30, 100.0 + 24, 470, 86, 43, get_WEISS(), get_TINTE(), 3.0);
      text(g, 'Wo ist', 16.0 + 60, 100.0 + 78, 28, get_TINTE());
      kreis(g, 16.0 + 196, 100.0 + 67, 36, c(16774084), get_TINTE(), 2.5);
      tier(g, gs.nr_1, 16.0 + 196, 100.0 + 67, 0.82);
      text(g, get_TIERE().get_c1px32_k$(gs.nr_1).name_1 + '?', 16.0 + 244, 100.0 + 78, 28, get_TINTE(), true, 0, 230);
      var inductionVariable = 0;
      var last = this.tiere_1.get_size_woubt6_k$() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          kreis(g, 16.0 + 540 + imul(i_0, 38), 100.0 + 67, 14, i_0 < this.dran_1 ? c(4431943) : c(16777215), get_TINTE(), 2.5);
        }
         while (inductionVariable <= last);
    }
    vorschau_qhr6wk_k$(g) {
      tier(g, 0, 0, -30, 1.5);
      // Inline function 'lokal' call
      var alt = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(0), numberToDouble(-8));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(0.72 === 1.0)) {
        g.scale_sr20cm_k$(0.72, 0.72);
      }
      // Inline function 'Versteck.vorschau.<anonymous>' call
      maleDeckung(this, g, 0);
      g.set_transform_jqh5mt_k$(alt);
    }
  }
  class Stueck {
    constructor(tier, hx, hy, sx, sy) {
      this.tier_1 = tier;
      this.hx_1 = hx;
      this.hy_1 = hy;
      this.sx_1 = sx;
      this.sy_1 = sy;
      this.x_1 = this.hx_1;
      this.y_1 = this.hy_1;
      this.fest_1 = false;
      this.flugSeit_1 = new Long(-1, -1);
      this.vonX_1 = 0.0;
      this.vonY_1 = 0.0;
      this.nachX_1 = 0.0;
      this.nachY_1 = 0.0;
    }
  }
  class sam$kotlin_Comparator$0_0 {
    constructor(function_0) {
      this.function_1 = function_0;
    }
    compare_bczr_k$(a, b) {
      return this.function_1(a, b);
    }
    compare(a, b) {
      return this.compare_bczr_k$(a, b);
    }
    getFunctionDelegate_jtodtf_k$() {
      return this.function_1;
    }
    equals(other) {
      var tmp;
      if (!(other == null) ? isInterface(other, Comparator) : false) {
        var tmp_0;
        if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
          tmp_0 = equals(this.getFunctionDelegate_jtodtf_k$(), other.getFunctionDelegate_jtodtf_k$());
        } else {
          tmp_0 = false;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      return hashCode(this.getFunctionDelegate_jtodtf_k$());
    }
  }
  class Schatten extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Schatten zuordnen';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.stuecke_1 = emptyList();
      this.griff_1 = null;
      this.gx_1 = 0.0;
      this.gy_1 = 0.0;
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    start_fyv442_k$() {
      var n = this.stufe_1 === 0 ? 3 : 5;
      var arten = take(shuffled_0(numberRangeToNumber(0, 7), this.w_1.zufall_1), n);
      var schattenPlatz = shuffled_0(until(0, n), this.w_1.zufall_1);
      var tmp = this;
      // Inline function 'kotlin.collections.map' call
      var this_0 = get_indices_0(arten);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
      var inductionVariable = this_0.first_1;
      var last = this_0.last_1;
      if (inductionVariable <= last)
        do {
          var item = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'Schatten.start.<anonymous>' call
          var i = item;
          var tmp$ret$0 = new Stueck(arten.get_c1px32_k$(i), 16.0 + 1568.0 * (i + 1 | 0) / (n + 1 | 0), 100.0 + 220, 16.0 + 1568.0 * (schattenPlatz.get_c1px32_k$(i) + 1 | 0) / (n + 1 | 0), 100.0 + 520);
          destination.add_utx5q5_k$(tmp$ret$0);
        }
         while (!(item === last));
      tmp.stuecke_1 = destination;
      this.griff_1 = null;
      this.hilfe_qhdlc6_k$();
    }
    hilfe_qhdlc6_k$() {
      return this.w_1.app_1.sag$default_1sotp3_k$('Schatten', 'Zieh jedes Tier auf seinen Schatten.');
    }
    druck_pvy4qn_k$(x, y) {
      var tmp0 = this.stuecke_1;
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.lastOrNull' call
        var iterator = tmp0.listIterator_70e65o_k$(tmp0.get_size_woubt6_k$());
        while (iterator.hasPrevious_qh0629_k$()) {
          var element = iterator.previous_l2dfd5_k$();
          // Inline function 'Schatten.druck.<anonymous>' call
          var tmp;
          if (!element.fest_1 && element.flugSeit_1.compareTo_222nlo_k$(new Long(0, 0)) < 0) {
            var tmp0_0 = x - element.x_1;
            // Inline function 'kotlin.math.hypot' call
            var y_0 = y - element.y_1;
            tmp = hypot(tmp0_0, y_0) < 95;
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$2;
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var s = tmp_0;
      this.griff_1 = s;
      this.gx_1 = x - s.x_1;
      this.gy_1 = y - s.y_1;
    }
    zieh_bu9im6_k$(x, y) {
      var tmp0_elvis_lhs = this.griff_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var s = tmp;
      s.x_1 = coerceIn_1(x - this.gx_1, 16.0 + 70, 16.0 + 1568.0 - 70);
      s.y_1 = coerceIn_1(y - this.gy_1, 100.0 + 70, 100.0 + 700.0 - 70);
    }
    los_ccy7wg_k$() {
      var tmp0_elvis_lhs = this.griff_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var s = tmp;
      this.griff_1 = null;
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = this.stuecke_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Schatten.los.<anonymous>' call
        var tmp0_0 = s.x_1 - element.sx_1;
        // Inline function 'kotlin.math.hypot' call
        var y = s.y_1 - element.sy_1;
        if (hypot(tmp0_0, y) < 125) {
          destination.add_utx5q5_k$(element);
        }
      }
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.collections.minByOrNull' call
        var iterator = destination.iterator_jk1svi_k$();
        if (!iterator.hasNext_bitz1p_k$()) {
          tmp$ret$4 = null;
          break $l$block_0;
        }
        var minElem = iterator.next_20eer_k$();
        if (!iterator.hasNext_bitz1p_k$()) {
          tmp$ret$4 = minElem;
          break $l$block_0;
        }
        // Inline function 'Schatten.los.<anonymous>' call
        var it = minElem;
        var tmp0_1 = s.x_1 - it.sx_1;
        // Inline function 'kotlin.math.hypot' call
        var y_0 = s.y_1 - it.sy_1;
        var minValue = hypot(tmp0_1, y_0);
        do {
          var e = iterator.next_20eer_k$();
          // Inline function 'Schatten.los.<anonymous>' call
          var tmp0_2 = s.x_1 - e.sx_1;
          // Inline function 'kotlin.math.hypot' call
          var y_1 = s.y_1 - e.sy_1;
          var v = hypot(tmp0_2, y_1);
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.hasNext_bitz1p_k$());
        tmp$ret$4 = minElem;
      }
      var nah = tmp$ret$4;
      if (nah === s) {
        s.fest_1 = true;
        fliege(this, s, s.sx_1, s.sy_1);
        Klang_getInstance().tier_morhwm_k$(s.tier_1);
        this.w_1.app_1.sag_7pp3ev_k$('Genau!', 'Das ist der Schatten ' + get_TIER_WESSEN().get_c1px32_k$(s.tier_1) + '.', get_AKZENT(), new Long(650, 0));
        var tmp5 = this.stuecke_1;
        var tmp$ret$9;
        $l$block_2: {
          // Inline function 'kotlin.collections.all' call
          var tmp_0;
          if (isInterface(tmp5, Collection)) {
            tmp_0 = tmp5.isEmpty_y1axqb_k$();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$9 = true;
            break $l$block_2;
          }
          var _iterator__ex2g4s_0 = tmp5.iterator_jk1svi_k$();
          while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
            var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
            // Inline function 'Schatten.los.<anonymous>' call
            if (!element_0.fest_1) {
              tmp$ret$9 = false;
              break $l$block_2;
            }
          }
          tmp$ret$9 = true;
        }
        if (tmp$ret$9) {
          this.w_1.geschafft_dcv0rr_k$(new Long(1700, 0));
        }
      } else {
        fliege(this, s, s.hx_1, s.hy_1);
        if (!(nah == null)) {
          this.w_1.app_1.sag$default_1sotp3_k$('Das passt nicht ganz.', 'Schau dir die Form genau an.');
        }
      }
    }
    tick_24asd_k$() {
      var bewegt = !(this.griff_1 == null);
      var _iterator__ex2g4s = this.stuecke_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var s = _iterator__ex2g4s.next_20eer_k$();
        if (s.flugSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
          // Inline function 'kotlin.Long.div' call
          // Inline function 'kotlin.math.min' call
          var b = this.w_1.zeit_1.minus_eruey4_k$(s.flugSeit_1).toDouble_ygsx0s_k$() / 300.0;
          var f = Math.min(1.0, b);
          var weich = 1 - (1 - f) * (1 - f);
          s.x_1 = s.vonX_1 + (s.nachX_1 - s.vonX_1) * weich;
          s.y_1 = s.vonY_1 + (s.nachY_1 - s.vonY_1) * weich;
          if (f >= 1)
            s.flugSeit_1 = new Long(-1, -1);
          bewegt = true;
        }
      }
      return bewegt;
    }
    male_r79lvq_k$(g) {
      text(g, 'Zieh jedes Tier auf seinen Schatten.', 16.0 + 1568.0 / 2, 100.0 + 72, 30, get_TINTE(), true, 1);
      kasten(g, 16.0 + 40, 100.0 + 400, 1568.0 - 80, 250, 40, c(16774084));
      var _iterator__ex2g4s = this.stuecke_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var s = _iterator__ex2g4s.next_20eer_k$();
        oval(g, s.sx_1, s.sy_1 + 92, 96, 16, c(15260072));
        g.drawImage_623t7i_k$(schattenBild(s.tier_1), numberToInt(s.sx_1 - 88), numberToInt(s.sy_1 - 88), 176, 176, null);
        if (!s.fest_1) {
          kreis(g, s.hx_1, s.hy_1, 100, null, c(15590352), 4.0);
        }
      }
      // Inline function 'kotlin.collections.sortedBy' call
      var this_0 = this.stuecke_1;
      // Inline function 'kotlin.comparisons.compareBy' call
      var tmp = Schatten$male$lambda(this);
      var tmp$ret$0 = new sam$kotlin_Comparator$0_0(tmp);
      var _iterator__ex2g4s_0 = sortedWith(this_0, tmp$ret$0).iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var s_0 = _iterator__ex2g4s_0.next_20eer_k$();
        if (s_0 === this.griff_1) {
          oval(g, s_0.x_1 + 8, s_0.y_1 + 96, 80, 12, c(1774656, 40));
        }
        tier(g, s_0.tier_1, s_0.x_1, s_0.y_1, s_0 === this.griff_1 ? 2.35 : 2.2);
        if (s_0.fest_1 && s_0.flugSeit_1.compareTo_222nlo_k$(new Long(0, 0)) < 0) {
          form(g, stern(s_0.sx_1 + 84, s_0.sy_1 - 78, 20.0, 9.0), c(16761095), get_TINTE(), 2.5);
        }
      }
    }
    vorschau_qhr6wk_k$(g) {
      g.drawImage_623t7i_k$(schattenBild(5), 0, -48, 104, 104, null);
      tier(g, 5, -44, 0, 1.3);
    }
  }
  class PunkteBild {
    constructor(name, farbe, punkte) {
      this.name_1 = name;
      this.farbe_1 = farbe;
      this.punkte_1 = punkte;
    }
  }
  class Punkte extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Punkte verbinden';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.bild_1 = get_PUNKTE_LEICHT().get_c1px32_k$(0);
      this.naechster_1 = 0;
      this.fertigSeit_1 = new Long(-1, -1);
      this.falschSeit_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
      this.mausX_1 = 0.0;
      this.mausY_1 = 0.0;
      this.unten_1 = false;
      this.mass_1 = 5.6;
      this.x0__1 = 16.0 + 1568.0 / 2 - 280;
      this.y0__1 = 100.0 + 66;
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    get_feierKnopf_e9c9l8_k$() {
      return new Pair('Ausmalen', Punkte$_get_feierKnopf_$lambda_jia2fu(this));
    }
    start_fyv442_k$() {
      var liste = this.stufe_1 === 0 ? get_PUNKTE_LEICHT() : get_PUNKTE_SCHWER();
      var tmp = this;
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var _iterator__ex2g4s = liste.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Punkte.start.<anonymous>' call
        if (!(element === this.bild_1)) {
          destination.add_utx5q5_k$(element);
        }
      }
      // Inline function 'kotlin.let' call
      // Inline function 'Punkte.start.<anonymous>' call
      tmp.bild_1 = destination.get_c1px32_k$(this.w_1.zufall_1.nextInt_kn2qxo_k$(destination.get_size_woubt6_k$()));
      this.naechster_1 = 0;
      this.fertigSeit_1 = new Long(-1, -1);
      this.falschSeit_1.clear_j9egeb_k$();
      this.unten_1 = false;
      this.hilfe_qhdlc6_k$();
    }
    hilfe_qhdlc6_k$() {
      if (this.naechster_1 === 0) {
        this.w_1.app_1.sag$default_1sotp3_k$('Punkte verbinden', 'Fang bei der Eins an und z\xE4hl weiter.');
      } else {
        this.w_1.app_1.sag$default_1sotp3_k$('Weiter!', 'Such die ' + (this.naechster_1 + 1 | 0) + '.');
      }
    }
    ort_a4n5tz_k$(i) {
      return new Pair(this.x0__1 + this.bild_1.punkte_1.get_c1px32_k$(i).first_1 * this.mass_1, this.y0__1 + this.bild_1.punkte_1.get_c1px32_k$(i).second_1 * this.mass_1);
    }
    druck_pvy4qn_k$(x, y) {
      this.unten_1 = true;
      this.mausX_1 = x;
      this.mausY_1 = y;
      pruefe(this, x, y, true);
    }
    zieh_bu9im6_k$(x, y) {
      this.mausX_1 = x;
      this.mausY_1 = y;
      pruefe(this, x, y, false);
    }
    los_ccy7wg_k$() {
      this.unten_1 = false;
    }
    tick_24asd_k$() {
      var tmp;
      if (this.unten_1 || this.fertigSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 || this.stufe_1 === 0) {
        tmp = true;
      } else {
        var tmp0 = this.falschSeit_1.get_values_ksazhn_k$();
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_0;
          if (isInterface(tmp0, Collection)) {
            tmp_0 = tmp0.isEmpty_y1axqb_k$();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Punkte.tick.<anonymous>' call
            if (this.w_1.zeit_1.minus_eruey4_k$(element).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
              tmp$ret$0 = true;
              break $l$block_0;
            }
          }
          tmp$ret$0 = false;
        }
        tmp = tmp$ret$0;
      }
      return tmp;
    }
    male_r79lvq_k$(g) {
      kasten(g, this.x0__1 - 40, this.y0__1 - 30, 640, 590, 30, c(16776178), c(15786696), 3.0);
      var n = this.bild_1.punkte_1.get_size_woubt6_k$();
      if (this.fertigSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
        var umriss = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
        var inductionVariable = 0;
        if (inductionVariable < n)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var _destruct__k2r9zo = this.ort_a4n5tz_k$(i);
            var x = _destruct__k2r9zo.component1_7eebsc_k$();
            var y = _destruct__k2r9zo.component2_7eebsb_k$();
            if (i === 0) {
              umriss.moveTo_ltzpwk_k$(x, y);
            } else {
              umriss.lineTo_a1jkg1_k$(x, y);
            }
          }
           while (inductionVariable < n);
        umriss.closePath_hm2tg3_k$();
        // Inline function 'kotlin.Long.div' call
        // Inline function 'kotlin.math.min' call
        var b = this.w_1.zeit_1.minus_eruey4_k$(this.fertigSeit_1).toDouble_ygsx0s_k$() / 700.0;
        var f = Math.min(1.0, b);
        form(g, umriss, new Color(this.bild_1.farbe_1.red_1, this.bild_1.farbe_1.green_1, this.bild_1.farbe_1.blue_1, numberToInt(255 * f)), get_TINTE(), 8.0);
        text(g, 'Das ist ' + this.bild_1.name_1 + '!', 16.0 + 1568.0 / 2, this.y0__1 + 606, 30, get_TINTE(), true, 1);
        return Unit_instance;
      }
      g.set_color_rdzxj6_k$(get_TINTE());
      g.stroke_1 = strich(8.0);
      var inductionVariable_0 = 1;
      var last = this.naechster_1;
      if (inductionVariable_0 < last)
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          g.draw_3xuw63_k$(Double_4.new_fx_awt_geom_Line2D_Double_kw2szu_k$(this.ort_a4n5tz_k$(i_0 - 1 | 0).first_1, this.ort_a4n5tz_k$(i_0 - 1 | 0).second_1, this.ort_a4n5tz_k$(i_0).first_1, this.ort_a4n5tz_k$(i_0).second_1));
        }
         while (inductionVariable_0 < last);
      if (this.unten_1 && this.naechster_1 > 0) {
        g.set_color_rdzxj6_k$(c(7097842, 170));
        var tmp = g;
        // Inline function 'kotlin.floatArrayOf' call
        var tmp$ret$2 = new Float32Array([4.0, 14.0]);
        tmp.stroke_1 = new BasicStroke(6.0, 1, 1, 10.0, tmp$ret$2, 0.0);
        g.draw_3xuw63_k$(Double_4.new_fx_awt_geom_Line2D_Double_kw2szu_k$(this.ort_a4n5tz_k$(this.naechster_1 - 1 | 0).first_1, this.ort_a4n5tz_k$(this.naechster_1 - 1 | 0).second_1, this.mausX_1, this.mausY_1));
      }
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < n)
        do {
          var i_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var _destruct__k2r9zo_0 = this.ort_a4n5tz_k$(i_1);
          var x_0 = _destruct__k2r9zo_0.component1_7eebsc_k$();
          var y_0 = _destruct__k2r9zo_0.component2_7eebsb_k$();
          var falsch = this.falschSeit_1.get_wei43m_k$(i_1);
          var tmp_0;
          if (!(falsch == null) && this.w_1.zeit_1.minus_eruey4_k$(falsch).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
            // Inline function 'kotlin.Long.div' call
            // Inline function 'kotlin.math.sin' call
            var x_1 = this.w_1.zeit_1.minus_eruey4_k$(falsch).toDouble_ygsx0s_k$() / 30.0;
            tmp_0 = 7 * Math.sin(x_1);
          } else {
            tmp_0 = 0.0;
          }
          var dx = tmp_0;
          var verbunden = i_1 < this.naechster_1;
          if (i_1 === this.naechster_1 && this.stufe_1 === 0) {
            // Inline function 'kotlin.Long.div' call
            // Inline function 'kotlin.math.sin' call
            var x_2 = this.w_1.zeit_1.toDouble_ygsx0s_k$() / 260.0;
            // Inline function 'kotlin.math.abs' call
            var x_3 = Math.sin(x_2);
            var puls = 26 + 6 * Math.abs(x_3);
            kreis(g, x_0, y_0, puls, c(7097842, 60));
          }
          kreis(g, x_0 + dx, y_0, 19, verbunden ? get_AKZENT() : get_WEISS(), get_TINTE(), 3.0);
          text(g, (i_1 + 1 | 0).toString(), x_0 + dx, y_0 + 6.5, 18, verbunden ? get_WEISS() : get_TINTE(), true, 1);
        }
         while (inductionVariable_1 < n);
    }
    vorschau_qhr6wk_k$(g) {
      // Inline function 'kotlin.collections.map' call
      var this_0 = get_PUNKTE_LEICHT().get_c1px32_k$(0).punkte_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Punkte.vorschau.<anonymous>' call
        var tmp$ret$0 = new Pair((item.first_1 - 50) * 1.75, (item.second_1 - 54) * 1.75);
        destination.add_utx5q5_k$(tmp$ret$0);
      }
      var p = destination;
      g.set_color_rdzxj6_k$(get_TINTE());
      g.stroke_1 = strich(4.5);
      var inductionVariable = 1;
      if (inductionVariable <= 6)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          g.draw_3xuw63_k$(Double_4.new_fx_awt_geom_Line2D_Double_kw2szu_k$(p.get_c1px32_k$(i - 1 | 0).first_1, p.get_c1px32_k$(i - 1 | 0).second_1, p.get_c1px32_k$(i).first_1, p.get_c1px32_k$(i).second_1));
        }
         while (inductionVariable <= 6);
      var iterator = p.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i_0 = index;
        index = index + 1 | 0;
        var q = iterator.next_20eer_k$();
        kreis(g, q.first_1, q.second_1, 10.5, i_0 <= 6 ? get_AKZENT() : get_WEISS(), get_TINTE(), 2.0);
        text(g, (i_0 + 1 | 0).toString(), q.first_1, q.second_1 + 4.5, 11, i_0 <= 6 ? get_WEISS() : get_TINTE(), true, 1);
      }
    }
  }
  class Modell {
    constructor(name, mass, hut, augen, augenAbstand, hals, zubehoer, male) {
      this.name_1 = name;
      this.mass_1 = mass;
      this.hut_1 = hut;
      this.augen_1 = augen;
      this.augenAbstand_1 = augenAbstand;
      this.hals_1 = hals;
      this.zubehoer_1 = zubehoer;
      this.male_1 = male;
    }
  }
  class Verkleiden extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Verkleiden';
      this.stufen_1 = listOf('Frei');
      this.modell_1 = 0;
      this.hutNr_1 = -1;
      this.brilleNr_1 = -1;
      this.halsNr_1 = -1;
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    start_fyv442_k$() {
      this.hutNr_1 = -1;
      this.brilleNr_1 = -1;
      this.halsNr_1 = -1;
      this.hilfe_qhdlc6_k$();
    }
    hilfe_qhdlc6_k$() {
      return this.w_1.app_1.sag$default_1sotp3_k$('Verkleiden', 'Such Hut, Brille und Schmuck aus. Dann mach ein Foto!');
    }
    maleFigur_nw6cct_k$(g, cx, cy, faktor) {
      var m = get_MODELLE().get_c1px32_k$(this.modell_1);
      var s = m.mass_1 * faktor;
      oval(g, cx, cy + 40 * s, 30 * s, 4.5 * s, c(8018990, 50));
      // Inline function 'lokal' call
      var alt = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(s === 1.0)) {
        g.scale_sr20cm_k$(s, s);
      }
      // Inline function 'Verkleiden.maleFigur.<anonymous>' call
      m.male_1(g);
      g.set_transform_jqh5mt_k$(alt);
      if (this.halsNr_1 >= 0) {
        var tmp6 = cx + m.hals_1.first_1 * s;
        var tmp7 = cy + m.hals_1.second_1 * s;
        // Inline function 'lokal' call
        var massstab = s * m.zubehoer_1;
        var alt_0 = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(tmp6), numberToDouble(tmp7));
        if (!(0.0 === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(0.0));
        }
        if (!(massstab === 1.0)) {
          g.scale_sr20cm_k$(massstab, massstab);
        }
        // Inline function 'Verkleiden.maleFigur.<anonymous>' call
        halsschmuck(g, this.halsNr_1);
        g.set_transform_jqh5mt_k$(alt_0);
      }
      if (this.brilleNr_1 >= 0) {
        var tmp11 = cx + m.augen_1.first_1 * s;
        var tmp12 = cy + m.augen_1.second_1 * s;
        // Inline function 'lokal' call
        var massstab_0 = s * m.zubehoer_1;
        var alt_1 = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(tmp11), numberToDouble(tmp12));
        if (!(0.0 === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(0.0));
        }
        if (!(massstab_0 === 1.0)) {
          g.scale_sr20cm_k$(massstab_0, massstab_0);
        }
        // Inline function 'Verkleiden.maleFigur.<anonymous>' call
        brille(g, this.brilleNr_1, m.augenAbstand_1 / m.zubehoer_1);
        g.set_transform_jqh5mt_k$(alt_1);
      }
      if (this.hutNr_1 >= 0) {
        var tmp16 = cx + m.hut_1.first_1 * s;
        var tmp17 = cy + m.hut_1.second_1 * s;
        // Inline function 'lokal' call
        var massstab_1 = s * m.zubehoer_1;
        var alt_2 = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(tmp16), numberToDouble(tmp17));
        if (!(0.0 === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(0.0));
        }
        if (!(massstab_1 === 1.0)) {
          g.scale_sr20cm_k$(massstab_1, massstab_1);
        }
        // Inline function 'Verkleiden.maleFigur.<anonymous>' call
        hut(g, this.hutNr_1);
        g.set_transform_jqh5mt_k$(alt_2);
      }
    }
    male_r79lvq_k$(g) {
      maleBuehne(this, g, 16.0 + 40, 100.0 + 40, 860.0, 620.0);
      this.maleFigur_nw6cct_k$(g, 16.0 + 470, 100.0 + 372, 1.0);
      text(g, get_MODELLE().get_c1px32_k$(this.modell_1).name_1, 16.0 + 72, 100.0 + 96, 30, get_TINTE());
      var tmp = 16.0 + 112;
      var tmp_0 = 100.0 + 360;
      rundKnopf_0(this, g, tmp, tmp_0, true, Verkleiden$male$lambda(this));
      var tmp_1 = 16.0 + 828;
      var tmp_2 = 100.0 + 360;
      rundKnopf_0(this, g, tmp_1, tmp_2, false, Verkleiden$male$lambda_0(this));
      var lx = 16.0 + 934;
      text(g, 'H\xFCte', lx, 100.0 + 76, 24, get_TINTE());
      var inductionVariable = 0;
      var last = get_HUETE().get_size_woubt6_k$() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp_3 = lx + imul(i, 102);
          var tmp_4 = 100.0 + 92;
          var tmp_5 = this.hutNr_1 === i;
          var tmp_6 = Verkleiden$male$lambda_1(g, i);
          feld(this, g, tmp_3, tmp_4, tmp_5, tmp_6, Verkleiden$male$lambda_2(this, i));
        }
         while (inductionVariable <= last);
      text(g, 'Brillen', lx, 100.0 + 236, 24, get_TINTE());
      var inductionVariable_0 = 0;
      var last_0 = get_BRILLEN().get_size_woubt6_k$() - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var tmp_7 = lx + imul(i_0, 102);
          var tmp_8 = 100.0 + 252;
          var tmp_9 = this.brilleNr_1 === i_0;
          var tmp_10 = Verkleiden$male$lambda_3(g, i_0);
          feld(this, g, tmp_7, tmp_8, tmp_9, tmp_10, Verkleiden$male$lambda_4(this, i_0));
        }
         while (inductionVariable_0 <= last_0);
      text(g, 'F\xFCr den Hals', lx, 100.0 + 396, 24, get_TINTE());
      var inductionVariable_1 = 0;
      var last_1 = get_HALSSCHMUCK().get_size_woubt6_k$() - 1 | 0;
      if (inductionVariable_1 <= last_1)
        do {
          var i_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var tmp_11 = lx + imul(i_1, 102);
          var tmp_12 = 100.0 + 412;
          var tmp_13 = this.halsNr_1 === i_1;
          var tmp_14 = Verkleiden$male$lambda_5(g, i_1);
          feld(this, g, tmp_11, tmp_12, tmp_13, tmp_14, Verkleiden$male$lambda_6(this, i_1));
        }
         while (inductionVariable_1 <= last_1);
      var tmp_15 = 100.0 + 566;
      var tmp_16 = c(14086399);
      grossKnopf(this, g, lx, tmp_15, 280.0, '\xDCberrasch mich!', tmp_16, Verkleiden$male$lambda_7(this));
      var tmp_17 = lx + 300;
      var tmp_18 = 100.0 + 566;
      var tmp_19 = c(12185800);
      grossKnopf(this, g, tmp_17, tmp_18, 300.0, 'Foto machen', tmp_19, Verkleiden$male$lambda_8(this));
    }
    vorschau_qhr6wk_k$(g) {
      kleks(g, 0, 22, false, 1.35);
      // Inline function 'lokal' call
      var cy = 22 - 42 * 1.35;
      var alt = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(0), numberToDouble(cy));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(1.35 === 1.0)) {
        g.scale_sr20cm_k$(1.35, 1.35);
      }
      // Inline function 'Verkleiden.vorschau.<anonymous>' call
      hut(g, 0);
      g.set_transform_jqh5mt_k$(alt);
      // Inline function 'lokal' call
      var cy_0 = 22 - 8 * 1.35;
      var alt_0 = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(0), numberToDouble(cy_0));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(1.35 === 1.0)) {
        g.scale_sr20cm_k$(1.35, 1.35);
      }
      // Inline function 'Verkleiden.vorschau.<anonymous>' call
      brille(g, 0, 13.0);
      g.set_transform_jqh5mt_k$(alt_0);
    }
  }
  class Ding {
    constructor(art, nr, farbe) {
      this.art_1 = art;
      this.nr_1 = nr;
      this.farbe_1 = farbe;
    }
  }
  class Platz_0 {
    constructor(x, y, mass, himmel, form) {
      form = form === VOID ? false : form;
      this.x_1 = x;
      this.y_1 = y;
      this.mass_1 = mass;
      this.himmel_1 = himmel;
      this.form_1 = form;
    }
  }
  class Unterschiede extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Unterschiede finden';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.plaetze_1 = listOf_0([new Platz_0(190.0, 150.0, 2.0, true), new Platz_0(520.0, 120.0, 1.8, true), new Platz_0(800.0, 230.0, 1.9, true), new Platz_0(360.0, 270.0, 1.5, true, true), new Platz_0(150.0, 490.0, 2.4, false), new Platz_0(380.0, 580.0, 1.9, false), new Platz_0(590.0, 470.0, 2.5, false), new Platz_0(800.0, 590.0, 1.9, false), new Platz_0(990.0, 480.0, 2.3, false), new Platz_0(600.0, 640.0, 1.1, false, true)]);
      this.links_1 = emptyList();
      this.rechts_1 = emptyList();
      this.unterschiede_1 = emptyList();
      this.gefunden_1 = HashSet.new_kotlin_collections_HashSet_ovxcsm_k$();
      this.welt_1 = 1;
      this.fehlX_1 = 0.0;
      this.fehlY_1 = 0.0;
      this.fehlSeit_1 = new Long(-1, -1);
      this.mass_1 = 740.0 / 1116;
      this.linksX_1 = 16.0 + 30;
      this.rechtsX_1 = 16.0 + 798;
      this.obenY_1 = 100.0 + 150;
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    start_fyv442_k$() {
      var z = this.w_1.zufall_1;
      this.welt_1 = listOf_0([1, 4, 5, 6]).get_c1px32_k$(z.nextInt_kn2qxo_k$(4));
      // Inline function 'kotlin.collections.map' call
      var this_0 = listOf_0([1, 10, 6, 5, 9, 14]);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Unterschiede.start.<anonymous>' call
        var tmp$ret$0 = new Ding(3, item, get_WEISS());
        destination.add_utx5q5_k$(tmp$ret$0);
      }
      var himmel = toMutableList(shuffled_0(destination, z));
      // Inline function 'kotlin.collections.map' call
      var this_1 = listOf_0([4, 3, 2, 12, 15, 11, 8, 13]);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_0 = this_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var item_0 = _iterator__ex2g4s_0.next_20eer_k$();
        // Inline function 'Unterschiede.start.<anonymous>' call
        var tmp$ret$3 = new Ding(3, item_0, get_WEISS());
        destination_0.add_utx5q5_k$(tmp$ret$3);
      }
      var tmp = destination_0;
      // Inline function 'kotlin.collections.map' call
      var this_2 = numberRangeToNumber(0, 7);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_2, 10));
      var inductionVariable = this_2.first_1;
      var last = this_2.last_1;
      if (inductionVariable <= last)
        do {
          var item_1 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'Unterschiede.start.<anonymous>' call
          var it = item_1;
          var tmp$ret$6 = new Ding(2, it, get_WEISS());
          destination_1.add_utx5q5_k$(tmp$ret$6);
        }
         while (!(item_1 === last));
      var boden = toMutableList(shuffled_0(plus_0(tmp, destination_1), z));
      // Inline function 'kotlin.collections.map' call
      var this_3 = listOf_0([0, 2, 6, 7, 8, 1]);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_2 = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_3, 10));
      var _iterator__ex2g4s_1 = this_3.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
        var item_2 = _iterator__ex2g4s_1.next_20eer_k$();
        // Inline function 'Unterschiede.start.<anonymous>' call
        var tmp$ret$9 = get_PALETTE().get_c1px32_k$(item_2).farbe_1;
        destination_2.add_utx5q5_k$(tmp$ret$9);
      }
      var bunt = destination_2;
      var tmp_0 = this;
      // Inline function 'kotlin.collections.map' call
      var this_4 = this.plaetze_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_3 = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_4, 10));
      var _iterator__ex2g4s_2 = this_4.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_2.hasNext_bitz1p_k$()) {
        var item_3 = _iterator__ex2g4s_2.next_20eer_k$();
        // Inline function 'Unterschiede.start.<anonymous>' call
        var tmp$ret$12 = item_3.form_1 ? new Ding(1, listOf_0([0, 3, 4, 5]).get_c1px32_k$(z.nextInt_kn2qxo_k$(4)), bunt.get_c1px32_k$(z.nextInt_kn2qxo_k$(bunt.get_size_woubt6_k$()))) : item_3.himmel_1 ? himmel.removeAt_6niowx_k$(0) : boden.removeAt_6niowx_k$(0);
        destination_3.add_utx5q5_k$(tmp$ret$12);
      }
      tmp_0.links_1 = destination_3;
      this.unterschiede_1 = take(shuffled_0(get_indices_0(this.plaetze_1), z), this.stufe_1 === 0 ? 3 : 5);
      var tmp_1 = this;
      // Inline function 'kotlin.collections.mapIndexed' call
      var this_5 = this.links_1;
      // Inline function 'kotlin.collections.mapIndexedTo' call
      var destination_4 = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_5, 10));
      var index = 0;
      var _iterator__ex2g4s_3 = this_5.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_3.hasNext_bitz1p_k$()) {
        var item_4 = _iterator__ex2g4s_3.next_20eer_k$();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        // Inline function 'Unterschiede.start.<anonymous>' call
        var i = checkIndexOverflow(_unary__edvuaz);
        var p = this.plaetze_1.get_c1px32_k$(i);
        var tmp_2;
        if (!this.unterschiede_1.contains_aljjnj_k$(i)) {
          tmp_2 = item_4;
        } else if (p.form_1) {
          var tmp_3 = ensureNotNull(item_4).nr_1;
          // Inline function 'kotlin.collections.filter' call
          // Inline function 'kotlin.collections.filterTo' call
          var destination_5 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
          var _iterator__ex2g4s_4 = bunt.iterator_jk1svi_k$();
          while (_iterator__ex2g4s_4.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s_4.next_20eer_k$();
            // Inline function 'Unterschiede.start.<anonymous>.<anonymous>' call
            if (!equals(element, item_4.farbe_1)) {
              destination_5.add_utx5q5_k$(element);
            }
          }
          // Inline function 'kotlin.let' call
          // Inline function 'Unterschiede.start.<anonymous>.<anonymous>' call
          var tmp$ret$19 = destination_5.get_c1px32_k$(z.nextInt_kn2qxo_k$(destination_5.get_size_woubt6_k$()));
          tmp_2 = new Ding(1, tmp_3, tmp$ret$19);
        } else if (z.nextDouble_s2xvfg_k$() < 0.4) {
          tmp_2 = null;
        } else if (p.himmel_1) {
          tmp_2 = himmel.removeAt_6niowx_k$(0);
        } else {
          tmp_2 = boden.removeAt_6niowx_k$(0);
        }
        var tmp$ret$20 = tmp_2;
        destination_4.add_utx5q5_k$(tmp$ret$20);
      }
      tmp_1.rechts_1 = destination_4;
      this.gefunden_1.clear_j9egeb_k$();
      this.fehlSeit_1 = new Long(-1, -1);
      var n = this.unterschiede_1.get_size_woubt6_k$();
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$24 = get_ZAHLWORT().get_c1px32_k$(n).toLowerCase();
      this.w_1.app_1.sag$default_1sotp3_k$('Unterschiede', 'Im rechten Bild sind ' + tmp$ret$24 + ' Dinge anders. Tipp sie an!');
    }
    hilfe_qhdlc6_k$() {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = this.unterschiede_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Unterschiede.hilfe.<anonymous>' call
        if (!this.gefunden_1.contains_aljjnj_k$(element)) {
          destination.add_utx5q5_k$(element);
        }
      }
      var offen = destination;
      var tmp0_elvis_lhs = firstOrNull(offen);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var p = this.plaetze_1.get_c1px32_k$(tmp);
      var wo = (p.y_1 < 350 ? 'oben ' : 'unten ') + (p.x_1 < 372 ? 'links' : p.x_1 < 744 ? 'in der Mitte' : 'rechts');
      this.w_1.app_1.sag$default_1sotp3_k$('Noch ' + offen.get_size_woubt6_k$() + ' ' + (offen.get_size_woubt6_k$() === 1 ? 'Unterschied' : 'Unterschiede'), 'Schau mal ' + wo + '.');
    }
    druck_pvy4qn_k$(x, y) {
      var anfang = x >= this.rechtsX_1 ? this.rechtsX_1 : this.linksX_1;
      var bx = (x - anfang) / this.mass_1;
      var by = (y - this.obenY_1) / this.mass_1;
      if (bx < 0 || bx > 1116 || by < 0 || by > 700)
        return Unit_instance;
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = get_indices_0(this.plaetze_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var inductionVariable = tmp0.first_1;
      var last = tmp0.last_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'Unterschiede.druck.<anonymous>' call
          var it = element;
          var tmp0_0 = bx - this.plaetze_1.get_c1px32_k$(it).x_1;
          // Inline function 'kotlin.math.hypot' call
          var y_0 = by - this.plaetze_1.get_c1px32_k$(it).y_1;
          if (hypot(tmp0_0, y_0) < 36 * this.plaetze_1.get_c1px32_k$(it).mass_1 + 34) {
            destination.add_utx5q5_k$(element);
          }
        }
         while (!(element === last));
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'kotlin.collections.minByOrNull' call
        var iterator = destination.iterator_jk1svi_k$();
        if (!iterator.hasNext_bitz1p_k$()) {
          tmp$ret$4 = null;
          break $l$block_0;
        }
        var minElem = iterator.next_20eer_k$();
        if (!iterator.hasNext_bitz1p_k$()) {
          tmp$ret$4 = minElem;
          break $l$block_0;
        }
        // Inline function 'Unterschiede.druck.<anonymous>' call
        var it_0 = minElem;
        var tmp0_1 = bx - this.plaetze_1.get_c1px32_k$(it_0).x_1;
        // Inline function 'kotlin.math.hypot' call
        var y_1 = by - this.plaetze_1.get_c1px32_k$(it_0).y_1;
        var minValue = hypot(tmp0_1, y_1);
        do {
          var e = iterator.next_20eer_k$();
          // Inline function 'Unterschiede.druck.<anonymous>' call
          var tmp0_2 = bx - this.plaetze_1.get_c1px32_k$(e).x_1;
          // Inline function 'kotlin.math.hypot' call
          var y_2 = by - this.plaetze_1.get_c1px32_k$(e).y_1;
          var v = hypot(tmp0_2, y_2);
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.hasNext_bitz1p_k$());
        tmp$ret$4 = minElem;
      }
      var i = tmp$ret$4;
      if (!(i == null) && this.unterschiede_1.contains_aljjnj_k$(i)) {
        if (!this.gefunden_1.add_utx5q5_k$(i))
          return Unit_instance;
        Klang_getInstance().glitzer_dmx3i1_k$();
        var was = this.plaetze_1.get_c1px32_k$(i).form_1 ? 'Die Farbe ist anders.' : this.rechts_1.get_c1px32_k$(i) == null ? 'Rechts fehlt etwas.' : 'Rechts ist etwas anderes.';
        this.w_1.app_1.sag$default_1sotp3_k$('Gefunden!', was);
        if (this.gefunden_1.get_size_woubt6_k$() === this.unterschiede_1.get_size_woubt6_k$()) {
          this.w_1.geschafft_dcv0rr_k$(new Long(1600, 0));
        }
      } else {
        this.fehlX_1 = x;
        this.fehlY_1 = y;
        this.fehlSeit_1 = this.w_1.zeit_1;
        this.w_1.app_1.sag$default_1sotp3_k$(!(i == null) ? 'Das ist gleich.' : 'Hier ist alles gleich.', 'Such weiter! Kleks hilft dir, wenn du ihn antippst.');
      }
    }
    tick_24asd_k$() {
      return this.fehlSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.w_1.zeit_1.minus_eruey4_k$(this.fehlSeit_1).compareTo_222nlo_k$(new Long(700, 0)) < 0;
    }
    male_r79lvq_k$(g) {
      text(g, 'Was ist im rechten Bild anders?', 16.0 + 40, 100.0 + 76, 30, get_TINTE());
      var inductionVariable = 0;
      var last = this.unterschiede_1.get_size_woubt6_k$() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          kreis(g, 16.0 + 1568.0 - 60 - imul((this.unterschiede_1.get_size_woubt6_k$() - 1 | 0) - i | 0, 44), 100.0 + 66, 16, i < this.gefunden_1.get_size_woubt6_k$() ? c(4431943) : c(15591386), get_TINTE(), 2.5);
        }
         while (inductionVariable <= last);
      maleBild(this, g, this.linksX_1, this.links_1);
      maleBild(this, g, this.rechtsX_1, this.rechts_1);
      if (this.fehlSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.w_1.zeit_1.minus_eruey4_k$(this.fehlSeit_1).compareTo_222nlo_k$(new Long(700, 0)) < 0) {
        linie(g, this.fehlX_1 - 14, this.fehlY_1 - 14, this.fehlX_1 + 14, this.fehlY_1 + 14, c(15022389), 6.0);
        linie(g, this.fehlX_1 + 14, this.fehlY_1 - 14, this.fehlX_1 - 14, this.fehlY_1 + 14, c(15022389), 6.0);
      }
    }
    vorschau_qhr6wk_k$(g) {
      var _iterator__ex2g4s = listOf_0([to(-78.0, true), to(6.0, false)]).iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
        var x = _destruct__k2r9zo.component1_7eebsc_k$();
        var mitHerz = _destruct__k2r9zo.component2_7eebsb_k$();
        kasten(g, x, -52, 74, 96, 10, c(13626367), get_TINTE(), 2.5);
        form(g, stern(x + 22, -26.0, 13.0, 5.6), c(16761095), get_TINTE(), 1.6);
        kasten(g, x + 12, 10, 26, 22, 3, c(16747109), get_TINTE(), 1.8);
        if (mitHerz) {
          form(g, herz(x + 54, 22.0, 10.0), c(15022389), get_TINTE(), 1.6);
        } else {
          kreis(g, x + 54, 22, 15, null, c(3055183), 3.5);
        }
      }
    }
  }
  class Xylophon extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Farben-Xylophon';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.hz_1 = listOf_0([261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25]);
      this.tonNamen_1 = listOf_0(['C', 'D', 'E', 'F', 'G', 'A', 'H', 'C']);
      var tmp = this;
      // Inline function 'kotlin.collections.map' call
      var this_0 = numberRangeToNumber(0, 7);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
      var inductionVariable = this_0.first_1;
      var last = this_0.last_1;
      if (inductionVariable <= last)
        do {
          var item = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'Xylophon.farben.<anonymous>' call
          var it = item;
          var tmp$ret$0 = get_PALETTE().get_c1px32_k$(it).farbe_1;
          destination.add_utx5q5_k$(tmp$ret$0);
        }
         while (!(item === last));
      tmp.farben_1 = destination;
      this.leicht_1 = listOf_0([listOf_0([0, 1, 2]), listOf_0([0, 1, 2, 3]), listOf_0([0, 1, 2, 3, 4, 4])]);
      this.schwer_1 = listOf_0([listOf_0([0, 1, 2, 0]), listOf_0([2, 3, 4, 2, 3, 4]), listOf_0([4, 5, 4, 3, 2, 0])]);
      this.phase_1 = 0;
      this.runde_1 = 0;
      this.pos_1 = 0;
      this.naechsterTonUm_1 = new Long(-1, -1);
      this.vorspielUm_1 = new Long(-1, -1);
      var tmp_0 = this;
      var tmp_1 = 0;
      var tmp_2 = longArray(8);
      while (tmp_1 < 8) {
        tmp_2[tmp_1] = new Long(-10000, -1);
        tmp_1 = tmp_1 + 1 | 0;
      }
      tmp_0.leuchtet_1 = tmp_2;
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    get_melodie_gy693w_k$() {
      var tmp = this.stufe_1 === 0 ? this.leicht_1 : this.schwer_1;
      // Inline function 'kotlin.math.min' call
      var a = this.runde_1;
      var tmp$ret$0 = Math.min(a, 2);
      return tmp.get_c1px32_k$(tmp$ret$0);
    }
    start_fyv442_k$() {
      this.phase_1 = 0;
      this.runde_1 = 0;
      this.pos_1 = 0;
      this.vorspielUm_1 = new Long(-1, -1);
      this.naechsterTonUm_1 = new Long(-1, -1);
      this.w_1.app_1.sag$default_1sotp3_k$('Xylophon', 'Tipp auf die Klangst\xE4be. Oder dr\xFCck auf Vorspielen.');
    }
    hilfe_qhdlc6_k$() {
      if (this.phase_1 === 0) {
        this.start_fyv442_k$();
      } else {
        this.vorspielen_lgwj9p_k$();
      }
    }
    vorspielen_lgwj9p_k$() {
      this.phase_1 = 1;
      this.pos_1 = 0;
      this.vorspielUm_1 = new Long(-1, -1);
      var tmp = this;
      var tmp0 = this.w_1.zeit_1;
      // Inline function 'kotlin.Long.plus' call
      var other = this.w_1.app_1.sprechen_1 ? 2400 : 700;
      tmp.naechsterTonUm_1 = tmp0.plus_gdf42y_k$(toLong(other));
      this.w_1.app_1.sag$default_1sotp3_k$('H\xF6r gut zu!', 'Danach spielst du es nach.');
    }
    stab_cpxycq_k$(i) {
      var h = 440.0 - imul(i, 26);
      return Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(16.0 + 208 + imul(i, 146), 100.0 + 300 - h / 2, 118.0, h);
    }
    druck_pvy4qn_k$(x, y) {
      if (this.phase_1 === 1)
        return Unit_instance;
      var tmp0 = numberRangeToNumber(0, 7);
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var inductionVariable = tmp0.first_1;
        var last = tmp0.last_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'Xylophon.druck.<anonymous>' call
            var it = element;
            if (this.stab_cpxycq_k$(it).contains_ow57vj_k$(x, y)) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
           while (!(element === last));
        tmp$ret$1 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var i = tmp;
      schlage(this, i);
      if (!(this.phase_1 === 2) || this.vorspielUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0)
        return Unit_instance;
      if (i === this.get_melodie_gy693w_k$().get_c1px32_k$(this.pos_1)) {
        this.pos_1 = this.pos_1 + 1 | 0;
        if (this.pos_1 === this.get_melodie_gy693w_k$().get_size_woubt6_k$()) {
          this.runde_1 = this.runde_1 + 1 | 0;
          if (this.runde_1 >= 3) {
            this.phase_1 = 0;
            this.w_1.geschafft_dcv0rr_k$(new Long(1000, 0));
          } else {
            this.w_1.app_1.sag$default_1sotp3_k$('Super!', 'Gleich kommt das n\xE4chste St\xFCck.');
            var tmp_0 = this;
            // Inline function 'kotlin.Long.plus' call
            tmp_0.vorspielUm_1 = this.w_1.zeit_1.plus_gdf42y_k$(toLong(2200));
          }
        }
      } else {
        this.pos_1 = 0;
        this.w_1.app_1.sag$default_1sotp3_k$('Fast!', 'H\xF6r noch mal gut zu.');
        var tmp_1 = this;
        // Inline function 'kotlin.Long.plus' call
        tmp_1.vorspielUm_1 = this.w_1.zeit_1.plus_gdf42y_k$(toLong(2000));
      }
    }
    tick_24asd_k$() {
      if (this.vorspielUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.w_1.zeit_1.compareTo_222nlo_k$(this.vorspielUm_1) >= 0) {
        this.vorspielen_lgwj9p_k$();
      }
      if (this.phase_1 === 1 && this.w_1.zeit_1.compareTo_222nlo_k$(this.naechsterTonUm_1) >= 0) {
        if (this.pos_1 < this.get_melodie_gy693w_k$().get_size_woubt6_k$()) {
          schlage(this, this.get_melodie_gy693w_k$().get_c1px32_k$(this.pos_1));
          this.pos_1 = this.pos_1 + 1 | 0;
          var tmp = this;
          // Inline function 'kotlin.Long.plus' call
          tmp.naechsterTonUm_1 = this.w_1.zeit_1.plus_gdf42y_k$(toLong(560));
        } else {
          this.phase_1 = 2;
          this.pos_1 = 0;
          this.w_1.app_1.sag$default_1sotp3_k$('Jetzt du!', 'Spiel die T\xF6ne nach.');
        }
      }
      var tmp_0;
      if (this.phase_1 === 1 || this.vorspielUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
        tmp_0 = true;
      } else {
        var tmp2 = this.leuchtet_1;
        var tmp$ret$2;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable = 0;
          var last = tmp2.length;
          while (inductionVariable < last) {
            var element = tmp2[inductionVariable];
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'Xylophon.tick.<anonymous>' call
            if (this.w_1.zeit_1.minus_eruey4_k$(element).compareTo_222nlo_k$(new Long(420, 0)) < 0) {
              tmp$ret$2 = true;
              break $l$block;
            }
          }
          tmp$ret$2 = false;
        }
        tmp_0 = tmp$ret$2;
      }
      return tmp_0;
    }
    male_r79lvq_k$(g) {
      var inductionVariable = 0;
      if (inductionVariable < 3)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          kreis(g, 16.0 + 60 + imul(i, 44), 100.0 + 56, 15, i < this.runde_1 ? c(4431943) : c(15591386), i === this.runde_1 && !(this.phase_1 === 0) ? get_AKZENT() : get_TINTE(), i === this.runde_1 && !(this.phase_1 === 0) ? 4.0 : 2.0);
        }
         while (inductionVariable < 3);
      form(g, pfad([16.0 + 170, 100.0 + 150, 16.0 + 1410, 100.0 + 196, 16.0 + 1410, 100.0 + 222, 16.0 + 170, 100.0 + 180]), c(14262622), get_TINTE(), 3.0);
      form(g, pfad([16.0 + 170, 100.0 + 420, 16.0 + 1410, 100.0 + 378, 16.0 + 1410, 100.0 + 404, 16.0 + 170, 100.0 + 450]), c(14262622), get_TINTE(), 3.0);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 7)
        do {
          var i_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var r = this.stab_cpxycq_k$(i_0);
          // Inline function 'kotlin.Long.div' call
          var t = this.w_1.zeit_1.minus_eruey4_k$(this.leuchtet_1[i_0]).toDouble_ygsx0s_k$() / 420.0;
          var an = 0.0 <= t ? t <= 1.0 : false;
          var tmp;
          if (an) {
            // Inline function 'kotlin.math.sin' call
            var x = t * 3.141592653589793;
            tmp = 1 + 0.06 * Math.sin(x);
          } else {
            tmp = 1.0;
          }
          var puls = tmp;
          var tmp4 = r.get_centerX_c9mbwa_k$();
          // Inline function 'lokal' call
          var cy = r.get_centerY_c9mbwb_k$();
          var alt = g.get_transform_px941v_k$();
          g.translate_cys4vy_k$(numberToDouble(tmp4), numberToDouble(cy));
          if (!(0.0 === 0.0)) {
            g.rotate_9kbnph_k$(bogenmass(0.0));
          }
          if (!(puls === 1.0)) {
            g.scale_sr20cm_k$(puls, puls);
          }
          // Inline function 'Xylophon.male.<anonymous>' call
          kasten(g, -r.width_1 / 2 + 4, -r.height_1 / 2 + 8, r.width_1, r.height_1, 22, c(1774656, 50));
          kasten(g, -r.width_1 / 2, -r.height_1 / 2, r.width_1, r.height_1, 22, this.farben_1.get_c1px32_k$(i_0), get_TINTE(), 4.0);
          kasten(g, -r.width_1 / 2 + 14, -r.height_1 / 2 + 14, 16, r.height_1 - 28, 8, c(16777215, 70));
          if (an) {
            kasten(g, -r.width_1 / 2, -r.height_1 / 2, r.width_1, r.height_1, 22, c(16777215, numberToInt(150 * (1 - t))));
          }
          kreis(g, 0, -r.height_1 / 2 + 36, 9, c(15527921), get_TINTE(), 2.5);
          kreis(g, 0, r.height_1 / 2 - 78, 9, c(15527921), get_TINTE(), 2.5);
          text(g, this.tonNamen_1.get_c1px32_k$(i_0), 0, r.height_1 / 2 - 24, 30, listOf_0([2, 3]).contains_aljjnj_k$(i_0) ? get_TINTE() : get_WEISS(), true, 1);
          g.set_transform_jqh5mt_k$(alt);
        }
         while (inductionVariable_0 <= 7);
      if (!(this.phase_1 === 0) && this.stufe_1 === 0) {
        var m = this.get_melodie_gy693w_k$();
        var x0 = 16.0 + 1568.0 / 2 - (m.get_size_woubt6_k$() - 1 | 0) * 27.0;
        var iterator = m.iterator_jk1svi_k$();
        var index = 0;
        while (iterator.hasNext_bitz1p_k$()) {
          var k = index;
          index = index + 1 | 0;
          var ton = iterator.next_20eer_k$();
          var gespielt = this.phase_1 === 2 && k < this.pos_1;
          kreis(g, x0 + imul(k, 54), 100.0 + 78, gespielt ? 20 : 16, this.farben_1.get_c1px32_k$(ton), get_TINTE(), gespielt ? 4.0 : 2.0);
        }
      }
      if (!this.w_1.get_belegt_bdle5u_k$()) {
        var name;
        switch (this.phase_1) {
          case 0:
            name = 'Vorspielen';
            break;
          case 1:
            name = 'Kleks spielt \u2026';
            break;
          default:
            name = 'Noch mal h\xF6ren';
            break;
        }
        var bx = 16.0 + 1568.0 / 2 - 180;
        var by = 100.0 + 580;
        kasten(g, bx, by + 5, 360, 80, 40, c(1774656, 40));
        kasten(g, bx, by, 360, 80, 40, this.phase_1 === 1 ? c(15591386) : c(16765503), get_TINTE(), 3.0);
        text(g, name, bx + 180, by + 50, 26, get_TINTE(), true, 1);
        var tmp_0 = Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(bx, by, 360.0, 80.0, 80.0, 80.0);
        this.w_1.app_1.knopf_azykd7_k$(tmp_0, Xylophon$male$lambda(this));
      }
    }
    vorschau_qhr6wk_k$(g) {
      var inductionVariable = 0;
      if (inductionVariable < 5)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var h = 120.0 - imul(i, 13);
          kasten(g, -84.0 + imul(i, 35), -h / 2, 28, h, 8, this.farben_1.get_c1px32_k$(i + (i > 2 ? 2 : 0) | 0), get_TINTE(), 2.5);
        }
         while (inductionVariable < 5);
      linie(g, 40, 62, 78, 30, c(9268835), 5.0);
      kreis(g, 80, 28, 10, c(16765503), get_TINTE(), 2.5);
    }
  }
  class Feld {
    constructor(form, nummer, zx, zy) {
      this.form_1 = form;
      this.nummer_1 = nummer;
      this.zx_1 = zx;
      this.zy_1 = zy;
      this.gefuellt_1 = false;
      this.falschSeit_1 = new Long(-10000, -1);
    }
  }
  class Vorlage {
    constructor(name, farben, felder, deko) {
      var tmp;
      if (deko === VOID) {
        tmp = Vorlage$_init_$lambda_x5mmld;
      } else {
        tmp = deko;
      }
      deko = tmp;
      this.name_1 = name;
      this.farben_1 = farben;
      this.felder_1 = felder;
      this.deko_1 = deko;
    }
  }
  class Zahlenbild extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Malen nach Zahlen';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.vorlage_1 = get_ZAHLEN_LEICHT().get_c1px32_k$(0);
      this.felder_1 = emptyList();
      this.gewaehlt_1 = 0;
      this.mass_1 = 1.28;
      this.bildX_1 = 16.0 + 500;
      this.bildY_1 = 100.0 + 30;
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    start_fyv442_k$() {
      var liste = this.stufe_1 === 0 ? get_ZAHLEN_LEICHT() : get_ZAHLEN_SCHWER();
      var tmp = this;
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var _iterator__ex2g4s = liste.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Zahlenbild.start.<anonymous>' call
        if (!(element === this.vorlage_1)) {
          destination.add_utx5q5_k$(element);
        }
      }
      // Inline function 'kotlin.let' call
      // Inline function 'Zahlenbild.start.<anonymous>' call
      tmp.vorlage_1 = destination.isEmpty_y1axqb_k$() ? liste.get_c1px32_k$(0) : destination.get_c1px32_k$(this.w_1.zufall_1.nextInt_kn2qxo_k$(destination.get_size_woubt6_k$()));
      this.felder_1 = this.vorlage_1.felder_1();
      this.gewaehlt_1 = 0;
      this.hilfe_qhdlc6_k$();
    }
    hilfe_qhdlc6_k$() {
      return this.w_1.app_1.sag$default_1sotp3_k$('Malen nach Zahlen', 'Such dir links eine Zahl aus und tipp auf ihre Felder.');
    }
    farbKnopf_h2km7z_k$(i) {
      return new Pair(16.0 + 150 + imul(i % 2 | 0, 200), 100.0 + 190 + imul(i / 2 | 0, 160));
    }
    druck_pvy4qn_k$(x, y) {
      var inductionVariable = 0;
      var last = this.vorlage_1.farben_1.get_size_woubt6_k$() - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var _destruct__k2r9zo = this.farbKnopf_h2km7z_k$(i);
          var fx = _destruct__k2r9zo.component1_7eebsc_k$();
          var fy = _destruct__k2r9zo.component2_7eebsb_k$();
          var tmp0 = x - fx;
          // Inline function 'kotlin.math.hypot' call
          var y_0 = y - fy;
          if (hypot(tmp0, y_0) < 68) {
            this.gewaehlt_1 = i;
            this.w_1.app_1.sag$default_1sotp3_k$('Die ' + (i + 1 | 0) + ' ist ' + this.vorlage_1.farben_1.get_c1px32_k$(i).first_1 + '.', 'Tipp auf alle Felder mit der ' + (i + 1 | 0) + '.', this.vorlage_1.farben_1.get_c1px32_k$(i).second_1);
            return Unit_instance;
          }
        }
         while (inductionVariable <= last);
      var bx = (x - this.bildX_1) / this.mass_1;
      var by = (y - this.bildY_1) / this.mass_1;
      var tmp2 = this.felder_1;
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.lastOrNull' call
        var iterator = tmp2.listIterator_70e65o_k$(tmp2.get_size_woubt6_k$());
        while (iterator.hasPrevious_qh0629_k$()) {
          var element = iterator.previous_l2dfd5_k$();
          // Inline function 'Zahlenbild.druck.<anonymous>' call
          if (element.form_1.contains_ow57vj_k$(bx, by)) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$2;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var f = tmp;
      if (f.gefuellt_1)
        return Unit_instance;
      if (f.nummer_1 === (this.gewaehlt_1 + 1 | 0)) {
        f.gefuellt_1 = true;
        Klang_getInstance().plop_fm1lvx_k$();
        var tmp4 = this.felder_1;
        var tmp$ret$3;
        $l$block_1: {
          // Inline function 'kotlin.collections.all' call
          var tmp_0;
          if (isInterface(tmp4, Collection)) {
            tmp_0 = tmp4.isEmpty_y1axqb_k$();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$3 = true;
            break $l$block_1;
          }
          var _iterator__ex2g4s = tmp4.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element_0 = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Zahlenbild.druck.<anonymous>' call
            if (!element_0.gefuellt_1) {
              tmp$ret$3 = false;
              break $l$block_1;
            }
          }
          tmp$ret$3 = true;
        }
        if (tmp$ret$3) {
          Klang_getInstance().glitzer_dmx3i1_k$();
          this.w_1.app_1.sag$default_1sotp3_k$('Fertig!', 'Das ist ' + this.vorlage_1.name_1 + '.');
          this.w_1.geschafft_dcv0rr_k$(new Long(1700, 0));
        }
      } else {
        f.falschSeit_1 = this.w_1.zeit_1;
        this.w_1.app_1.sag$default_1sotp3_k$('Hier steht die ' + f.nummer_1 + '.', 'Die ' + f.nummer_1 + ' ist ' + this.vorlage_1.farben_1.get_c1px32_k$(f.nummer_1 - 1 | 0).first_1 + '. Tipp links auf die ' + f.nummer_1 + '.');
      }
    }
    tick_24asd_k$() {
      var tmp0 = this.felder_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp;
        if (isInterface(tmp0, Collection)) {
          tmp = tmp0.isEmpty_y1axqb_k$();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'Zahlenbild.tick.<anonymous>' call
          if (this.w_1.zeit_1.minus_eruey4_k$(element.falschSeit_1).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      return tmp$ret$0;
    }
    male_r79lvq_k$(g) {
      text(g, 'Welche Zahl?', 16.0 + 250, 100.0 + 84, 30, get_TINTE(), true, 1);
      var iterator = this.vorlage_1.farben_1.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i = index;
        index = index + 1 | 0;
        var f = iterator.next_20eer_k$();
        var _destruct__k2r9zo = this.farbKnopf_h2km7z_k$(i);
        var fx = _destruct__k2r9zo.component1_7eebsc_k$();
        var fy = _destruct__k2r9zo.component2_7eebsb_k$();
        var tmp0 = this.felder_1;
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.none' call
          var tmp;
          if (isInterface(tmp0, Collection)) {
            tmp = tmp0.isEmpty_y1axqb_k$();
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Zahlenbild.male.<anonymous>' call
            if (element.nummer_1 === (i + 1 | 0) && !element.gefuellt_1) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
          }
          tmp$ret$0 = true;
        }
        var fertig = tmp$ret$0;
        if (i === this.gewaehlt_1) {
          kreis(g, fx, fy, 72, get_WEISS(), get_AKZENT(), 6.0);
        }
        kreis(g, fx, fy + 4, 58, c(1774656, 40));
        kreis(g, fx, fy, 58, f.second_1, get_TINTE(), 3.5);
        text(g, (i + 1 | 0).toString(), fx, fy + 18, 52, hell(this, f.second_1) ? get_TINTE() : get_WEISS(), true, 1);
        if (fertig) {
          kreis(g, fx + 44, fy - 44, 19, c(4431943), get_WEISS(), 3.0);
          form(g, pfad([fx + 35, fy - 44, fx + 42, fy - 36, fx + 54, fy - 52], false), null, get_WEISS(), 4.5);
        }
      }
      var b = 800 * this.mass_1;
      var h = 500 * this.mass_1;
      kasten(g, this.bildX_1 + 3, this.bildY_1 + 6, b, h, 22, c(8018990, 50));
      var alt = g.get_clip_wok5uh_k$();
      g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(this.bildX_1, this.bildY_1, b, h, 44.0, 44.0));
      var tmp3 = this.bildX_1;
      var tmp4 = this.bildY_1;
      // Inline function 'lokal' call
      var massstab = this.mass_1;
      var alt_0 = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(tmp3), numberToDouble(tmp4));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(massstab === 1.0)) {
        g.scale_sr20cm_k$(massstab, massstab);
      }
      // Inline function 'Zahlenbild.male.<anonymous>' call
      var _iterator__ex2g4s_0 = this.felder_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var f_0 = _iterator__ex2g4s_0.next_20eer_k$();
        var falsch = this.w_1.zeit_1.minus_eruey4_k$(f_0.falschSeit_1).compareTo_222nlo_k$(new Long(520, 0)) < 0;
        form(g, f_0.form_1, f_0.gefuellt_1 ? this.vorlage_1.farben_1.get_c1px32_k$(f_0.nummer_1 - 1 | 0).second_1 : falsch ? c(16766678) : get_WEISS(), get_TINTE(), 3.0);
      }
      var _iterator__ex2g4s_1 = this.felder_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
        var f_1 = _iterator__ex2g4s_1.next_20eer_k$();
        if (!f_1.gefuellt_1) {
          kreis(g, f_1.zx_1, f_1.zy_1 - 9, 17, c(16777215, 215));
          text(g, f_1.nummer_1.toString(), f_1.zx_1, f_1.zy_1, 26, c(5591147), true, 1);
        }
      }
      this.vorlage_1.deko_1(g);
      g.set_transform_jqh5mt_k$(alt_0);
      g.set_clip_sfio55_k$(alt);
      kasten(g, this.bildX_1, this.bildY_1, b, h, 22, null, get_TINTE(), 4.0);
    }
    vorschau_qhr6wk_k$(g) {
      kasten(g, -80, -56, 160, 112, 10, get_WEISS(), get_TINTE(), 2.5);
      form(g, pfad([-80, 14, 80, 14, 80, 56, -80, 56]), c(6732650), get_TINTE(), 2.5);
      kasten(g, -34, -16, 52, 44, 2, get_WEISS(), get_TINTE(), 2.5);
      form(g, pfad([-42, -16, -8, -46, 26, -16]), c(15022389), get_TINTE(), 2.5);
      kreis(g, 52, -30, 15, c(16635957), get_TINTE(), 2.5);
      text(g, '2', -8, 14, 22, c(5591147), true, 1);
      text(g, '1', -56, -24, 20, c(5591147), true, 1);
    }
  }
  class Labyrinth extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Labyrinth';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.breit_1 = 6;
      this.hoch_1 = 4;
      var tmp = this;
      var tmp_0 = 0;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = fillArrayVal(Array(1), null);
      while (tmp_0 < 1) {
        tmp_1[tmp_0] = booleanArray(1);
        tmp_0 = tmp_0 + 1 | 0;
      }
      tmp.wandRechts_1 = tmp_1;
      var tmp_2 = this;
      var tmp_3 = 0;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_4 = fillArrayVal(Array(1), null);
      while (tmp_3 < 1) {
        tmp_4[tmp_3] = booleanArray(1);
        tmp_3 = tmp_3 + 1 | 0;
      }
      tmp_2.wandUnten_1 = tmp_4;
      this.hx_1 = 0;
      this.hy_1 = 0;
      this.weg_1 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      this.sterne_1 = emptyList();
      this.sterneBis_1 = new Long(-1, -1);
      this.angekommen_1 = false;
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    start_fyv442_k$() {
      this.breit_1 = this.stufe_1 === 0 ? 6 : 10;
      this.hoch_1 = this.stufe_1 === 0 ? 4 : 6;
      var tmp = this;
      var tmp_0 = 0;
      var tmp_1 = this.breit_1;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_2 = fillArrayVal(Array(tmp_1), null);
      while (tmp_0 < tmp_1) {
        var tmp_3 = tmp_0;
        var tmp_4 = 0;
        var tmp_5 = this.hoch_1;
        var tmp_6 = booleanArray(tmp_5);
        while (tmp_4 < tmp_5) {
          tmp_6[tmp_4] = true;
          tmp_4 = tmp_4 + 1 | 0;
        }
        tmp_2[tmp_3] = tmp_6;
        tmp_0 = tmp_0 + 1 | 0;
      }
      tmp.wandRechts_1 = tmp_2;
      var tmp_7 = this;
      var tmp_8 = 0;
      var tmp_9 = this.breit_1;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_10 = fillArrayVal(Array(tmp_9), null);
      while (tmp_8 < tmp_9) {
        var tmp_11 = tmp_8;
        var tmp_12 = 0;
        var tmp_13 = this.hoch_1;
        var tmp_14 = booleanArray(tmp_13);
        while (tmp_12 < tmp_13) {
          tmp_14[tmp_12] = true;
          tmp_12 = tmp_12 + 1 | 0;
        }
        tmp_10[tmp_11] = tmp_14;
        tmp_8 = tmp_8 + 1 | 0;
      }
      tmp_7.wandUnten_1 = tmp_10;
      var tmp_15 = 0;
      var tmp_16 = this.breit_1;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_17 = fillArrayVal(Array(tmp_16), null);
      while (tmp_15 < tmp_16) {
        tmp_17[tmp_15] = booleanArray(this.hoch_1);
        tmp_15 = tmp_15 + 1 | 0;
      }
      var besucht = tmp_17;
      var stapel = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      stapel.add_utx5q5_k$(to(0, 0));
      besucht[0][0] = true;
      $l$loop_0: while (true) {
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!!stapel.isEmpty_y1axqb_k$()) {
          break $l$loop_0;
        }
        var _destruct__k2r9zo = last(stapel);
        var x = _destruct__k2r9zo.component1_7eebsc_k$();
        var y = _destruct__k2r9zo.component2_7eebsb_k$();
        // Inline function 'kotlin.collections.filter' call
        var tmp0 = listOf_0([to(1, 0), to(-1, 0), to(0, 1), to(0, -1)]);
        // Inline function 'kotlin.collections.filterTo' call
        var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
        var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'Labyrinth.start.<anonymous>' call
          var dx = element.component1_7eebsc_k$();
          var dy = element.component2_7eebsb_k$();
          var tmp_18;
          var tmp_19;
          var containsUpper = this.breit_1;
          var containsArg = x + dx | 0;
          if (0 <= containsArg ? containsArg < containsUpper : false) {
            var containsUpper_0 = this.hoch_1;
            var containsArg_0 = y + dy | 0;
            tmp_19 = 0 <= containsArg_0 ? containsArg_0 < containsUpper_0 : false;
          } else {
            tmp_19 = false;
          }
          if (tmp_19) {
            tmp_18 = !besucht[x + dx | 0][y + dy | 0];
          } else {
            tmp_18 = false;
          }
          if (tmp_18) {
            destination.add_utx5q5_k$(element);
          }
        }
        var frei = destination;
        if (frei.isEmpty_y1axqb_k$()) {
          stapel.removeAt_6niowx_k$(stapel.get_size_woubt6_k$() - 1 | 0);
          continue $l$loop_0;
        }
        var _destruct__k2r9zo_0 = frei.get_c1px32_k$(this.w_1.zufall_1.nextInt_kn2qxo_k$(frei.get_size_woubt6_k$()));
        var dx_0 = _destruct__k2r9zo_0.component1_7eebsc_k$();
        var dy_0 = _destruct__k2r9zo_0.component2_7eebsb_k$();
        if (dx_0 === 1) {
          this.wandRechts_1[x][y] = false;
        } else if (dx_0 === -1) {
          this.wandRechts_1[x - 1 | 0][y] = false;
        } else if (dy_0 === 1) {
          this.wandUnten_1[x][y] = false;
        } else {
          this.wandUnten_1[x][y - 1 | 0] = false;
        }
        besucht[x + dx_0 | 0][y + dy_0 | 0] = true;
        stapel.add_utx5q5_k$(new Pair(x + dx_0 | 0, y + dy_0 | 0));
      }
      this.hx_1 = 0;
      this.hy_1 = 0;
      this.angekommen_1 = false;
      this.sterneBis_1 = new Long(-1, -1);
      this.weg_1.clear_j9egeb_k$();
      this.weg_1.add_utx5q5_k$(to(0, 0));
      this.w_1.app_1.sag$default_1sotp3_k$('Labyrinth', 'F\xFChr den Hasen zur Karotte. Zieh ihn mit dem Finger.');
    }
    offen_tou4rs_k$(x, y, dx, dy) {
      var tmp;
      var containsUpper = this.breit_1;
      var containsArg = x + dx | 0;
      if (!(0 <= containsArg ? containsArg < containsUpper : false)) {
        tmp = true;
      } else {
        var containsUpper_0 = this.hoch_1;
        var containsArg_0 = y + dy | 0;
        tmp = !(0 <= containsArg_0 ? containsArg_0 < containsUpper_0 : false);
      }
      if (tmp)
        return false;
      return dx === 1 ? !this.wandRechts_1[x][y] : dx === -1 ? !this.wandRechts_1[x - 1 | 0][y] : dy === 1 ? !this.wandUnten_1[x][y] : !this.wandUnten_1[x][y - 1 | 0];
    }
    loesung_5mwlb1_k$() {
      var woher = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
      var offenListe = ArrayDeque.new_kotlin_collections_ArrayDeque_sf0swv_k$();
      var start = new Pair(this.hx_1, this.hy_1);
      var ziel = new Pair(this.breit_1 - 1 | 0, this.hoch_1 - 1 | 0);
      offenListe.add_utx5q5_k$(start);
      // Inline function 'kotlin.collections.set' call
      woher.put_4fpzoq_k$(start, start);
      $l$loop_0: while (true) {
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!!offenListe.isEmpty_y1axqb_k$()) {
          break $l$loop_0;
        }
        var p = offenListe.removeFirst_58pi0k_k$();
        if (p.equals(ziel))
          break $l$loop_0;
        var _iterator__ex2g4s = listOf_0([to(1, 0), to(-1, 0), to(0, 1), to(0, -1)]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
          var dx = _destruct__k2r9zo.component1_7eebsc_k$();
          var dy = _destruct__k2r9zo.component2_7eebsb_k$();
          var q = new Pair(p.first_1 + dx | 0, p.second_1 + dy | 0);
          var tmp;
          if (this.offen_tou4rs_k$(p.first_1, p.second_1, dx, dy)) {
            // Inline function 'kotlin.collections.contains' call
            // Inline function 'kotlin.collections.containsKey' call
            tmp = !(isInterface(woher, KtMap) ? woher : THROW_CCE()).containsKey_aw81wo_k$(q);
          } else {
            tmp = false;
          }
          if (tmp) {
            // Inline function 'kotlin.collections.set' call
            woher.put_4fpzoq_k$(q, p);
            offenListe.add_utx5q5_k$(q);
          }
        }
      }
      var pfad = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var p_0 = ziel;
      while (!p_0.equals(start)) {
        pfad.add_dl6gt3_k$(0, p_0);
        var tmp0_elvis_lhs = woher.get_wei43m_k$(p_0);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          return emptyList();
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        p_0 = tmp_0;
      }
      return pfad;
    }
    hilfe_qhdlc6_k$() {
      this.sterne_1 = take(this.loesung_5mwlb1_k$(), 4);
      var tmp = this;
      // Inline function 'kotlin.Long.plus' call
      tmp.sterneBis_1 = this.w_1.zeit_1.plus_gdf42y_k$(toLong(3000));
      this.w_1.app_1.sag$default_1sotp3_k$('Hier entlang!', 'Folg den Sternen.');
    }
    get_zelle_j2b4j5_k$() {
      var tmp0 = 1380.0 / this.breit_1;
      // Inline function 'kotlin.math.min' call
      var b = 600.0 / this.hoch_1;
      return Math.min(tmp0, b);
    }
    mitte_50lomv_k$(x, y) {
      return new Pair(_get_links__eq4bew(this) + (x + 0.5) * this.get_zelle_j2b4j5_k$(), _get_oben__dbcemn(this) + (y + 0.5) * this.get_zelle_j2b4j5_k$());
    }
    druck_pvy4qn_k$(x, y) {
      return gehe(this, x, y);
    }
    zieh_bu9im6_k$(x, y) {
      return gehe(this, x, y);
    }
    tick_24asd_k$() {
      var tmp;
      if (this.sterneBis_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
        var tmp_0 = this.w_1.zeit_1;
        // Inline function 'kotlin.Long.plus' call
        var tmp$ret$0 = this.sterneBis_1.plus_gdf42y_k$(toLong(100));
        tmp = tmp_0.compareTo_222nlo_k$(tmp$ret$0) < 0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    male_r79lvq_k$(g) {
      var z = this.get_zelle_j2b4j5_k$();
      kasten(g, _get_links__eq4bew(this) - 18, _get_oben__dbcemn(this) - 18, this.breit_1 * z + 36, this.hoch_1 * z + 36, 26, c(14939094));
      if (this.weg_1.get_size_woubt6_k$() > 1) {
        var spur = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
        var iterator = this.weg_1.iterator_jk1svi_k$();
        var index = 0;
        while (iterator.hasNext_bitz1p_k$()) {
          var i = index;
          index = index + 1 | 0;
          var p = iterator.next_20eer_k$();
          var _destruct__k2r9zo = this.mitte_50lomv_k$(p.first_1, p.second_1);
          var mx = _destruct__k2r9zo.component1_7eebsc_k$();
          var my = _destruct__k2r9zo.component2_7eebsb_k$();
          if (i === 0) {
            spur.moveTo_ltzpwk_k$(mx, my);
          } else {
            spur.lineTo_a1jkg1_k$(mx, my);
          }
        }
        form(g, spur, null, c(16765503), z * 0.2);
      }
      g.set_color_rdzxj6_k$(c(3046706));
      g.stroke_1 = strich(z * 0.12);
      g.draw_3xuw63_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(_get_links__eq4bew(this), _get_oben__dbcemn(this), this.breit_1 * z, this.hoch_1 * z, 10.0, 10.0));
      var inductionVariable = 0;
      var last = this.breit_1;
      if (inductionVariable < last)
        do {
          var x = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = 0;
          var last_0 = this.hoch_1;
          if (inductionVariable_0 < last_0)
            do {
              var y = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (x < (this.breit_1 - 1 | 0) && this.wandRechts_1[x][y]) {
                g.draw_3xuw63_k$(Double_4.new_fx_awt_geom_Line2D_Double_kw2szu_k$(_get_links__eq4bew(this) + (x + 1 | 0) * z, _get_oben__dbcemn(this) + y * z, _get_links__eq4bew(this) + (x + 1 | 0) * z, _get_oben__dbcemn(this) + (y + 1 | 0) * z));
              }
              if (y < (this.hoch_1 - 1 | 0) && this.wandUnten_1[x][y]) {
                g.draw_3xuw63_k$(Double_4.new_fx_awt_geom_Line2D_Double_kw2szu_k$(_get_links__eq4bew(this) + x * z, _get_oben__dbcemn(this) + (y + 1 | 0) * z, _get_links__eq4bew(this) + (x + 1 | 0) * z, _get_oben__dbcemn(this) + (y + 1 | 0) * z));
              }
            }
             while (inductionVariable_0 < last_0);
        }
         while (inductionVariable < last);
      if (this.sterneBis_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.w_1.zeit_1.compareTo_222nlo_k$(this.sterneBis_1) < 0) {
        var _iterator__ex2g4s = this.sterne_1.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var p_0 = _iterator__ex2g4s.next_20eer_k$();
          var _destruct__k2r9zo_0 = this.mitte_50lomv_k$(p_0.first_1, p_0.second_1);
          var mx_0 = _destruct__k2r9zo_0.component1_7eebsc_k$();
          var my_0 = _destruct__k2r9zo_0.component2_7eebsb_k$();
          form(g, stern(mx_0, my_0, z * 0.2, z * 0.09), c(16761095), get_TINTE(), 2.5);
        }
      }
      var _destruct__k2r9zo_1 = this.mitte_50lomv_k$(this.breit_1 - 1 | 0, this.hoch_1 - 1 | 0);
      var kx = _destruct__k2r9zo_1.component1_7eebsc_k$();
      var ky = _destruct__k2r9zo_1.component2_7eebsb_k$();
      if (!this.angekommen_1) {
        // Inline function 'lokal' call
        var massstab = z / 88;
        var alt = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(kx), numberToDouble(ky));
        if (!(20.0 === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(20.0));
        }
        if (!(massstab === 1.0)) {
          g.scale_sr20cm_k$(massstab, massstab);
        }
        // Inline function 'Labyrinth.male.<anonymous>' call
        maleKarotte(this, g);
        g.set_transform_jqh5mt_k$(alt);
      }
      var _destruct__k2r9zo_2 = this.mitte_50lomv_k$(this.hx_1, this.hy_1);
      var mx_1 = _destruct__k2r9zo_2.component1_7eebsc_k$();
      var my_1 = _destruct__k2r9zo_2.component2_7eebsb_k$();
      tier(g, 5, mx_1, my_1, z / 96);
    }
    vorschau_qhr6wk_k$(g) {
      kasten(g, -84, -58, 168, 116, 10, c(14939094), c(3046706), 5.0);
      g.set_color_rdzxj6_k$(c(3046706));
      g.stroke_1 = strich(5.0);
      var _iterator__ex2g4s = listOf_0([new Pair(to(-28, -58), to(-28, 0)), new Pair(to(28, 58), to(28, 0)), new Pair(to(-28, 0), to(0, 0)), new Pair(to(28, -58), to(28, -22)), new Pair(to(-84, 22), to(-50, 22))]).iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
        var a = _destruct__k2r9zo.component1_7eebsc_k$();
        var b = _destruct__k2r9zo.component2_7eebsb_k$();
        g.draw_3xuw63_k$(Double_4.new_fx_awt_geom_Line2D_Double_kw2szu_k$(a.first_1, a.second_1, b.first_1, b.second_1));
      }
      tier(g, 5, -56, -28, 0.55);
      // Inline function 'lokal' call
      var alt = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(58), numberToDouble(30));
      if (!(20.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(20.0));
      }
      if (!(0.7 === 1.0)) {
        g.scale_sr20cm_k$(0.7, 0.7);
      }
      // Inline function 'Labyrinth.vorschau.<anonymous>' call
      maleKarotte(this, g);
      g.set_transform_jqh5mt_k$(alt);
    }
  }
  class Tier_0 {
    constructor(nr, x, y) {
      this.nr_1 = nr;
      this.x_1 = x;
      this.y_1 = y;
      this.zahl_1 = 0;
      this.wackelSeit_1 = new Long(-10000, -1);
    }
  }
  class sam$kotlin_Comparator$0_1 {
    constructor(function_0) {
      this.function_1 = function_0;
    }
    compare_bczr_k$(a, b) {
      return this.function_1(a, b);
    }
    compare(a, b) {
      return this.compare_bczr_k$(a, b);
    }
    getFunctionDelegate_jtodtf_k$() {
      return this.function_1;
    }
    equals(other) {
      var tmp;
      if (!(other == null) ? isInterface(other, Comparator) : false) {
        var tmp_0;
        if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
          tmp_0 = equals(this.getFunctionDelegate_jtodtf_k$(), other.getFunctionDelegate_jtodtf_k$());
        } else {
          tmp_0 = false;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    hashCode() {
      return hashCode(this.getFunctionDelegate_jtodtf_k$());
    }
  }
  class Zaehlen extends Spiel {
    constructor(w) {
      super(w);
      this.name_1 = 'Z\xE4hlen';
      this.stufen_1 = listOf_0(['Leicht', 'Schwer']);
      this.tiere_1 = emptyList();
      this.art_1 = 0;
      this.anzahl_1 = 0;
      this.antworten_1 = emptyList();
      this.runde_1 = 0;
      this.runden_1 = 5;
      this.gezaehlt_1 = 0;
      this.weiterUm_1 = new Long(-1, -1);
      this.falschSeit_1 = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
    }
    get_name_woqyms_k$() {
      return this.name_1;
    }
    get_stufen_jnrnc4_k$() {
      return this.stufen_1;
    }
    start_fyv442_k$() {
      this.runde_1 = 0;
      this.art_1 = -1;
      neueRunde_0(this);
    }
    hilfe_qhdlc6_k$() {
      return this.w_1.app_1.sag$default_1sotp3_k$('Wie viele ' + get_TIER_MEHRZAHL().get_c1px32_k$(this.art_1) + '?', 'Tipp jedes Tier einmal an, dann z\xE4hle ich mit.');
    }
    antwortFeld_t6zbuo_k$(i) {
      var n = this.antworten_1.get_size_woubt6_k$();
      var x0 = 16.0 + (1568.0 - (imul(n, 130) + imul(n - 1 | 0, 30) | 0)) / 2;
      return Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(x0 + imul(i, 160), 100.0 + 700.0 - 148, 130.0, 112.0);
    }
    druck_pvy4qn_k$(x, y) {
      if (this.weiterUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0)
        return Unit_instance;
      var tmp0 = get_indices_0(this.antworten_1);
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var inductionVariable = tmp0.first_1;
        var last = tmp0.last_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'Zaehlen.druck.<anonymous>' call
            var it = element;
            if (this.antwortFeld_t6zbuo_k$(it).contains_ow57vj_k$(x, y)) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
           while (!(element === last));
        tmp$ret$1 = null;
      }
      var a = tmp$ret$1;
      if (!(a == null)) {
        if (this.antworten_1.get_c1px32_k$(a) === this.anzahl_1) {
          var _iterator__ex2g4s = this.tiere_1.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var t = _iterator__ex2g4s.next_20eer_k$();
            if (t.nr_1 === this.art_1 && t.zahl_1 === 0) {
              var tmp = t;
              this.gezaehlt_1 = this.gezaehlt_1 + 1 | 0;
              tmp.zahl_1 = this.gezaehlt_1;
            }
          }
          var tmp_0 = this;
          // Inline function 'kotlin.Long.plus' call
          tmp_0.weiterUm_1 = this.w_1.zeit_1.plus_gdf42y_k$(toLong(2500));
          Klang_getInstance().ding_oqffam_k$();
          var tmp_1;
          if (this.anzahl_1 === 1) {
            tmp_1 = 'Es ist ' + get_TIER_EINS().get_c1px32_k$(this.art_1) + '.';
          } else {
            // Inline function 'kotlin.text.lowercase' call
            // Inline function 'kotlin.js.asDynamic' call
            tmp_1 = 'Es sind ' + get_ZAHLWORT().get_c1px32_k$(this.anzahl_1).toLowerCase() + ' ' + get_TIER_MEHRZAHL().get_c1px32_k$(this.art_1) + '.';
          }
          this.w_1.app_1.sag_7pp3ev_k$('Richtig!', tmp_1, get_AKZENT(), new Long(300, 0));
        } else {
          var tmp5 = this.falschSeit_1;
          // Inline function 'kotlin.collections.set' call
          var value = this.w_1.zeit_1;
          tmp5.put_4fpzoq_k$(a, value);
          this.w_1.app_1.sag$default_1sotp3_k$('Nicht ganz.', 'Z\xE4hl noch mal. Tipp jedes Tier einmal an.');
        }
        return Unit_instance;
      }
      // Inline function 'kotlin.collections.filter' call
      var tmp0_0 = this.tiere_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var _iterator__ex2g4s_0 = tmp0_0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
        var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
        // Inline function 'Zaehlen.druck.<anonymous>' call
        var tmp0_1 = x - element_0.x_1;
        // Inline function 'kotlin.math.hypot' call
        var y_0 = y - element_0.y_1;
        if (hypot(tmp0_1, y_0) < 72) {
          destination.add_utx5q5_k$(element_0);
        }
      }
      var tmp$ret$9;
      $l$block_1: {
        // Inline function 'kotlin.collections.minByOrNull' call
        var iterator = destination.iterator_jk1svi_k$();
        if (!iterator.hasNext_bitz1p_k$()) {
          tmp$ret$9 = null;
          break $l$block_1;
        }
        var minElem = iterator.next_20eer_k$();
        if (!iterator.hasNext_bitz1p_k$()) {
          tmp$ret$9 = minElem;
          break $l$block_1;
        }
        // Inline function 'Zaehlen.druck.<anonymous>' call
        var it_0 = minElem;
        var tmp0_2 = x - it_0.x_1;
        // Inline function 'kotlin.math.hypot' call
        var y_1 = y - it_0.y_1;
        var minValue = hypot(tmp0_2, y_1);
        do {
          var e = iterator.next_20eer_k$();
          // Inline function 'Zaehlen.druck.<anonymous>' call
          var tmp0_3 = x - e.x_1;
          // Inline function 'kotlin.math.hypot' call
          var y_2 = y - e.y_1;
          var v = hypot(tmp0_3, y_2);
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.hasNext_bitz1p_k$());
        tmp$ret$9 = minElem;
      }
      var tmp0_elvis_lhs = tmp$ret$9;
      var tmp_2;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp_2 = tmp0_elvis_lhs;
      }
      var t_0 = tmp_2;
      if (t_0.nr_1 === this.art_1) {
        if (!(t_0.zahl_1 === 0))
          return Unit_instance;
        var tmp_3 = t_0;
        this.gezaehlt_1 = this.gezaehlt_1 + 1 | 0;
        tmp_3.zahl_1 = this.gezaehlt_1;
        Klang_getInstance().plop_fm1lvx_k$();
        this.w_1.app_1.sag$default_1sotp3_k$(get_ZAHLWORT().get_c1px32_k$(this.gezaehlt_1), this.gezaehlt_1 === this.anzahl_1 ? 'Mehr finde ich nicht. Wie viele sind es?' : 'Weiter!');
      } else {
        t_0.wackelSeit_1 = this.w_1.zeit_1;
        this.w_1.app_1.sag$default_1sotp3_k$('Das ist ' + get_TIER_EINS().get_c1px32_k$(t_0.nr_1) + '.', 'Wir z\xE4hlen nur die ' + get_TIER_MEHRZAHL().get_c1px32_k$(this.art_1) + '.');
      }
    }
    tick_24asd_k$() {
      if (this.weiterUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this.w_1.zeit_1.compareTo_222nlo_k$(this.weiterUm_1) >= 0) {
        this.weiterUm_1 = new Long(-1, -1);
        this.runde_1 = this.runde_1 + 1 | 0;
        if (this.runde_1 >= this.runden_1) {
          this.w_1.geschafft_dcv0rr_k$(new Long(0, 0));
        } else {
          neueRunde_0(this);
        }
        return true;
      }
      var tmp;
      var tmp_0;
      if (this.weiterUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0) {
        tmp_0 = true;
      } else {
        var tmp0 = this.tiere_1;
        var tmp$ret$0;
        $l$block_0: {
          // Inline function 'kotlin.collections.any' call
          var tmp_1;
          if (isInterface(tmp0, Collection)) {
            tmp_1 = tmp0.isEmpty_y1axqb_k$();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
          var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Zaehlen.tick.<anonymous>' call
            if (this.w_1.zeit_1.minus_eruey4_k$(element.wackelSeit_1).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
              tmp$ret$0 = true;
              break $l$block_0;
            }
          }
          tmp$ret$0 = false;
        }
        tmp_0 = tmp$ret$0;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        var tmp2 = this.falschSeit_1.get_values_ksazhn_k$();
        var tmp$ret$2;
        $l$block_2: {
          // Inline function 'kotlin.collections.any' call
          var tmp_2;
          if (isInterface(tmp2, Collection)) {
            tmp_2 = tmp2.isEmpty_y1axqb_k$();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$2 = false;
            break $l$block_2;
          }
          var _iterator__ex2g4s_0 = tmp2.iterator_jk1svi_k$();
          while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
            var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
            // Inline function 'Zaehlen.tick.<anonymous>' call
            if (this.w_1.zeit_1.minus_eruey4_k$(element_0).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
              tmp$ret$2 = true;
              break $l$block_2;
            }
          }
          tmp$ret$2 = false;
        }
        tmp = tmp$ret$2;
      }
      return tmp;
    }
    male_r79lvq_k$(g) {
      var alt = g.get_clip_wok5uh_k$();
      g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(16.0, 100.0, 1568.0, 700.0, 52.0, 52.0));
      wiesenGrund(g);
      oval(g, 16.0 + 1568.0 / 2, 100.0 + 222 + 700, 1500, 700, c(9425263));
      var _iterator__ex2g4s = this.tiere_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var t = _iterator__ex2g4s.next_20eer_k$();
        var tmp;
        if (this.w_1.zeit_1.minus_eruey4_k$(t.wackelSeit_1).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
          // Inline function 'kotlin.Long.div' call
          // Inline function 'kotlin.math.sin' call
          var x = this.w_1.zeit_1.minus_eruey4_k$(t.wackelSeit_1).toDouble_ygsx0s_k$() / 36.0;
          tmp = 10 * Math.sin(x);
        } else {
          tmp = 0.0;
        }
        var wackel = tmp;
        oval(g, t.x_1, t.y_1 + 54, 44, 8, c(1774656, 30));
        var tmp4 = t.x_1;
        // Inline function 'lokal' call
        var cy = t.y_1;
        var alt_0 = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(tmp4), numberToDouble(cy));
        if (!(wackel === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(wackel));
        }
        if (!(1.0 === 1.0)) {
          g.scale_sr20cm_k$(1.0, 1.0);
        }
        // Inline function 'Zaehlen.male.<anonymous>' call
        tier(g, t.nr_1, 0, 0, 1.5);
        g.set_transform_jqh5mt_k$(alt_0);
        if (t.zahl_1 > 0) {
          kreis(g, t.x_1 + 44, t.y_1 - 44, 22, get_AKZENT(), get_WEISS(), 3.5);
          text(g, t.zahl_1.toString(), t.x_1 + 44, t.y_1 - 36, 24, get_WEISS(), true, 1);
        }
      }
      g.set_clip_sfio55_k$(alt);
      kasten(g, 16.0 + 30, 100.0 + 24, 560, 86, 43, get_WEISS(), get_TINTE(), 3.0);
      text(g, 'Wie viele', 16.0 + 60, 100.0 + 78, 28, get_TINTE());
      kreis(g, 16.0 + 236, 100.0 + 67, 36, c(16774084), get_TINTE(), 2.5);
      tier(g, this.art_1, 16.0 + 236, 100.0 + 67, 0.82);
      text(g, get_TIER_MEHRZAHL().get_c1px32_k$(this.art_1) + '?', 16.0 + 284, 100.0 + 78, 28, get_TINTE(), true, 0, 280);
      var inductionVariable = 0;
      var last = this.runden_1;
      if (inductionVariable < last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          kreis(g, 16.0 + 630 + imul(i, 38), 100.0 + 67, 14, i < this.runde_1 ? c(4431943) : get_WEISS(), get_TINTE(), 2.5);
        }
         while (inductionVariable < last);
      var iterator = this.antworten_1.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i_0 = index;
        index = index + 1 | 0;
        var a = iterator.next_20eer_k$();
        var r = this.antwortFeld_t6zbuo_k$(i_0);
        var falsch = this.falschSeit_1.get_wei43m_k$(i_0);
        var tmp_0;
        if (!(falsch == null) && this.w_1.zeit_1.minus_eruey4_k$(falsch).compareTo_222nlo_k$(new Long(520, 0)) < 0) {
          // Inline function 'kotlin.Long.div' call
          // Inline function 'kotlin.math.sin' call
          var x_0 = this.w_1.zeit_1.minus_eruey4_k$(falsch).toDouble_ygsx0s_k$() / 34.0;
          tmp_0 = 9 * Math.sin(x_0);
        } else {
          tmp_0 = 0.0;
        }
        var dx = tmp_0;
        var richtig = this.weiterUm_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && a === this.anzahl_1;
        kasten(g, r.x_1 + dx + 3, r.y_1 + 7, r.width_1, r.height_1, 26, c(1774656, 50));
        kasten(g, r.x_1 + dx, r.y_1, r.width_1, r.height_1, 26, richtig ? c(12185800) : c(16765503), richtig ? c(3055183) : get_TINTE(), richtig ? 7.0 : 3.5);
        text(g, a.toString(), r.get_centerX_c9mbwa_k$() + dx, r.y_1 + 78, 62, get_TINTE(), true, 1);
      }
    }
    vorschau_qhr6wk_k$(g) {
      var iterator = listOf_0([to(-56, -28), to(0, -28), to(56, -28)]).iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i = index;
        index = index + 1 | 0;
        var p = iterator.next_20eer_k$();
        tier(g, 7, p.first_1, p.second_1, 0.72);
        kreis(g, p.first_1 + 18 | 0, p.second_1 - 24 | 0, 10, get_AKZENT(), get_WEISS(), 2.0);
        text(g, (i + 1 | 0).toString(), p.first_1 + 18 | 0, p.second_1 - 20 | 0, 12, get_WEISS(), true, 1);
      }
      kasten(g, -34, 12, 68, 50, 12, c(16765503), get_TINTE(), 2.5);
      text(g, '3', 0, 52, 38, get_TINTE(), true, 1);
    }
  }
  class BildEintrag {
    constructor(name, zeit) {
      this.name_1 = name;
      this.zeit_1 = zeit;
    }
  }
  class Eintrag {
    constructor(name, spruch) {
      this.name_1 = name;
      this.spruch_1 = spruch;
    }
  }
  class Malfarbe {
    constructor(name, farbe, spruch) {
      this.name_1 = name;
      this.farbe_1 = farbe;
      this.spruch_1 = spruch;
    }
  }
  //endregion
  function get_indices(_this__u8e3s4) {
    return new IntRange(0, get_lastIndex(_this__u8e3s4));
  }
  function sum(_this__u8e3s4) {
    var sum = 0.0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sum = sum + element;
    }
    return sum;
  }
  function contains(_this__u8e3s4, element) {
    return indexOf_0(_this__u8e3s4, element) >= 0;
  }
  function filterNotNull(_this__u8e3s4) {
    return filterNotNullTo(_this__u8e3s4, ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$());
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function single(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('Array is empty.');
      case 1:
        tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Array has more than one element.');
    }
    return tmp;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function indexOf_0(_this__u8e3s4, element) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (element === _this__u8e3s4[index]) {
          return index;
        }
      }
       while (inductionVariable <= last);
    return -1;
  }
  function filterNotNullTo(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (!(element == null)) {
        destination.add_utx5q5_k$(element);
      }
    }
    return destination;
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.add_utx5q5_k$(item);
    }
    return destination;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder.new_kotlin_text_StringBuilder_u46mrb_k$(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.append_jgojdo_k$(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.append_jgojdo_k$(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.append_jgojdo_k$(truncated);
    }
    buffer.append_jgojdo_k$(postfix);
    return buffer;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder.new_kotlin_text_StringBuilder_u46mrb_k$(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.append_jgojdo_k$(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.iterator_jk1svi_k$();
    $l$loop: while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.append_jgojdo_k$(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.append_jgojdo_k$(truncated);
    }
    buffer.append_jgojdo_k$(postfix);
    return buffer;
  }
  function drop(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      // Inline function 'kotlin.collections.drop.<anonymous>' call
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
    }
    if (n === 0)
      return toList(_this__u8e3s4);
    var list;
    if (isInterface(_this__u8e3s4, Collection)) {
      var resultSize = _this__u8e3s4.get_size_woubt6_k$() - n | 0;
      if (resultSize <= 0)
        return emptyList();
      if (resultSize === 1)
        return listOf(last_0(_this__u8e3s4));
      list = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(resultSize);
      if (isInterface(_this__u8e3s4, KtList)) {
        if (isInterface(_this__u8e3s4, RandomAccess)) {
          var inductionVariable = n;
          var last = _this__u8e3s4.get_size_woubt6_k$();
          if (inductionVariable < last)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              list.add_utx5q5_k$(_this__u8e3s4.get_c1px32_k$(index));
            }
             while (inductionVariable < last);
        } else {
          // Inline function 'kotlin.collections.iterator' call
          var _iterator__ex2g4s = _this__u8e3s4.listIterator_70e65o_k$(n);
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var item = _iterator__ex2g4s.next_20eer_k$();
            list.add_utx5q5_k$(item);
          }
        }
        return list;
      }
    } else {
      list = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    }
    var count = 0;
    var _iterator__ex2g4s_0 = _this__u8e3s4.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var item_0 = _iterator__ex2g4s_0.next_20eer_k$();
      if (count >= n)
        list.add_utx5q5_k$(item_0);
      else {
        count = count + 1 | 0;
      }
    }
    return optimizeReadOnlyList(list);
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.get_size_woubt6_k$() : false) ? _this__u8e3s4.get_c1px32_k$(index) : null;
  }
  function plus(_this__u8e3s4, element) {
    var result = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(_this__u8e3s4.get_size_woubt6_k$() + 1 | 0);
    result.addAll_h3ej1q_k$(_this__u8e3s4);
    result.add_utx5q5_k$(element);
    return result;
  }
  function toMutableList(_this__u8e3s4) {
    return ArrayList.new_kotlin_collections_ArrayList_nk3udn_k$(_this__u8e3s4);
  }
  function toHashSet(_this__u8e3s4) {
    return toCollection_0(_this__u8e3s4, HashSet.new_kotlin_collections_HashSet_9nbh5e_k$(mapCapacity(collectionSizeOrDefault(_this__u8e3s4, 12))));
  }
  function toList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.get_size_woubt6_k$()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.get_c1px32_k$(0);
          } else {
            tmp_0 = _this__u8e3s4.iterator_jk1svi_k$().next_20eer_k$();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      // Inline function 'kotlin.collections.take.<anonymous>' call
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.get_size_woubt6_k$())
        return toList(_this__u8e3s4);
      if (n === 1)
        return listOf(first(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(n);
    var _iterator__ex2g4s = _this__u8e3s4.iterator_jk1svi_k$();
    $l$loop: while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s.next_20eer_k$();
      list.add_utx5q5_k$(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function plus_0(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(_this__u8e3s4.get_size_woubt6_k$() + elements.get_size_woubt6_k$() | 0);
      result.addAll_h3ej1q_k$(_this__u8e3s4);
      result.addAll_h3ej1q_k$(elements);
      return result;
    } else {
      var result_0 = ArrayList.new_kotlin_collections_ArrayList_nk3udn_k$(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function reversed(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.get_size_woubt6_k$() <= 1;
    } else {
      tmp = false;
    }
    if (tmp)
      return toList(_this__u8e3s4);
    var list = toMutableList_0(_this__u8e3s4);
    reverse(list);
    return list;
  }
  function firstOrNull(_this__u8e3s4) {
    return _this__u8e3s4.isEmpty_y1axqb_k$() ? null : _this__u8e3s4.get_c1px32_k$(0);
  }
  function last(_this__u8e3s4) {
    if (_this__u8e3s4.isEmpty_y1axqb_k$())
      throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('List is empty.');
    return _this__u8e3s4.get_c1px32_k$(get_lastIndex_1(_this__u8e3s4));
  }
  function sorted(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.get_size_woubt6_k$() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      // Inline function 'kotlin.collections.sorted.<anonymous>' call
      sort(this_0);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList_0(_this__u8e3s4);
    // Inline function 'kotlin.collections.sorted.<anonymous>' call
    sort_0(this_1);
    return this_1;
  }
  function shuffle(_this__u8e3s4, random) {
    var inductionVariable = get_lastIndex_1(_this__u8e3s4);
    if (1 <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var j = random.nextInt_kn2qxo_k$(i + 1 | 0);
        _this__u8e3s4.set_82063s_k$(j, _this__u8e3s4.set_82063s_k$(i, _this__u8e3s4.get_c1px32_k$(j)));
      }
       while (1 <= inductionVariable);
  }
  function toMutableList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$());
  }
  function single_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return single_1(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.iterator_jk1svi_k$();
      if (!iterator.hasNext_bitz1p_k$())
        throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('Collection is empty.');
      var single = iterator.next_20eer_k$();
      if (iterator.hasNext_bitz1p_k$())
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Collection has more than one element.');
      return single;
    }
  }
  function last_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return last(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.iterator_jk1svi_k$();
      if (!iterator.hasNext_bitz1p_k$())
        throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('Collection is empty.');
      var last_0 = iterator.next_20eer_k$();
      while (iterator.hasNext_bitz1p_k$())
        last_0 = iterator.next_20eer_k$();
      return last_0;
    }
  }
  function sortedWith(_this__u8e3s4, comparator) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.get_size_woubt6_k$() <= 1)
        return toList(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      // Inline function 'kotlin.collections.sortedWith.<anonymous>' call
      sortWith(this_0, comparator);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList_0(_this__u8e3s4);
    // Inline function 'kotlin.collections.sortedWith.<anonymous>' call
    sortWith_0(this_1, comparator);
    return this_1;
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s.next_20eer_k$();
      destination.add_utx5q5_k$(item);
    }
    return destination;
  }
  function first(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.iterator_jk1svi_k$();
      if (!iterator.hasNext_bitz1p_k$())
        throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('Collection is empty.');
      return iterator.next_20eer_k$();
    }
  }
  function single_1(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.get_size_woubt6_k$()) {
      case 0:
        throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('List is empty.');
      case 1:
        tmp = _this__u8e3s4.get_c1px32_k$(0);
        break;
      default:
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('List has more than one element.');
    }
    return tmp;
  }
  function first_0(_this__u8e3s4) {
    if (_this__u8e3s4.isEmpty_y1axqb_k$())
      throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('List is empty.');
    return _this__u8e3s4.get_c1px32_k$(0);
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_7().EMPTY_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue.compareTo_222nlo_k$(maximumValue) > 0)
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Cannot coerce value to an empty range: maximum ' + maximumValue.toString() + ' is less than minimum ' + minimumValue.toString() + '.');
    if (_this__u8e3s4.compareTo_222nlo_k$(minimumValue) < 0)
      return minimumValue;
    if (_this__u8e3s4.compareTo_222nlo_k$(maximumValue) > 0)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceIn_1(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function downTo(_this__u8e3s4, to) {
    return Companion_instance_8.fromClosedRange_y6bqsv_k$(_this__u8e3s4, to, -1);
  }
  function step(_this__u8e3s4, step) {
    checkStepIsPositive(step > 0, step);
    return Companion_instance_8.fromClosedRange_y6bqsv_k$(_this__u8e3s4.first_1, _this__u8e3s4.last_1, _this__u8e3s4.step_1 > 0 ? step : -step | 0);
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function asIterable(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
  }
  function last_1(_this__u8e3s4) {
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(_this__u8e3s4) === 0)
      throw NoSuchElementException.new_kotlin_NoSuchElementException_eborbh_k$('Char sequence is empty.');
    return charSequenceGet(_this__u8e3s4, get_lastIndex_2(_this__u8e3s4));
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function _Char___init__impl__6a9atx_0(code) {
    // Inline function 'kotlin.UShort.toInt' call
    var tmp$ret$0 = _UShort___get_data__impl__g0245(code) & 65535;
    return _Char___init__impl__6a9atx(tmp$ret$0);
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance === VOID)
      new Companion();
    return Companion_instance;
  }
  function implement(interfaces) {
    var maxSize = 1;
    var masks = [];
    var inductionVariable = 0;
    var last = interfaces.length;
    while (inductionVariable < last) {
      var i = interfaces[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var currentSize = maxSize;
      var tmp0_elvis_lhs = i.prototype.$imask$;
      var imask = tmp0_elvis_lhs == null ? i.$imask$ : tmp0_elvis_lhs;
      if (!(imask == null)) {
        masks.push(imask);
        currentSize = imask.length;
      }
      var iid = i.$metadata$.iid;
      var tmp;
      if (iid == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.js.implement.<anonymous>' call
        tmp = bitMaskWith(iid);
      }
      var iidImask = tmp;
      if (!(iidImask == null)) {
        masks.push(iidImask);
        currentSize = Math.max(currentSize, iidImask.length);
      }
      if (currentSize > maxSize) {
        maxSize = currentSize;
      }
    }
    return compositeBitMask(maxSize, masks);
  }
  function bitMaskWith(activeBit) {
    var numberIndex = activeBit >> 5;
    var intArray = new Int32Array(numberIndex + 1 | 0);
    var positionInNumber = activeBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    intArray[numberIndex] = intArray[numberIndex] | numberWithSettledBit;
    return intArray;
  }
  function compositeBitMask(capacity, masks) {
    var tmp = 0;
    var tmp_0 = new Int32Array(capacity);
    while (tmp < capacity) {
      var tmp_1 = tmp;
      var result = 0;
      var inductionVariable = 0;
      var last = masks.length;
      while (inductionVariable < last) {
        var mask = masks[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (tmp_1 < mask.length) {
          result = result | mask[tmp_1];
        }
      }
      tmp_0[tmp_1] = result;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function isBitSet(_this__u8e3s4, possibleActiveBit) {
    var numberIndex = possibleActiveBit >> 5;
    if (numberIndex > _this__u8e3s4.length)
      return false;
    var positionInNumber = possibleActiveBit & 31;
    var numberWithSettledBit = 1 << positionInNumber;
    return !((_this__u8e3s4[numberIndex] & numberWithSettledBit) === 0);
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function arrayIterator(array) {
    return new arrayIterator$1(array);
  }
  function booleanArray(size) {
    var tmp0 = 'BooleanArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), false);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function longArray(size) {
    var tmp0 = 'LongArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), new Long(0, 0));
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      // Inline function 'kotlin.js.lowIndex.<anonymous>' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.Char' call
      var code = a.charCodeAt(index);
      var tmp_0;
      // Inline function 'kotlin.code' call
      var this_0 = _Char___init__impl__6a9atx(0);
      if (code < Char__toInt_impl_vasixd(this_0)) {
        tmp_0 = true;
      } else {
        // Inline function 'kotlin.code' call
        var this_1 = _Char___init__impl__6a9atx(65535);
        tmp_0 = code > Char__toInt_impl_vasixd(this_1);
      }
      if (tmp_0) {
        throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Invalid Char code: ' + code);
      }
      tmp = numberToChar(code);
    } else {
      tmp = a.get_kdzpvg_k$(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.get_length_g42xv3_k$();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.substring(startIndex, endIndex);
    } else {
      tmp = a.subSequence_hm5hnj_k$(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, b.toDouble_ygsx0s_k$());
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.compareTo_hpufkf_k$(b);
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function defineProp(obj, name, getter, setter) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter});
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function hashCode(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var MASK = BigInt(4.294967295E9);
    var bigNumber = value < 0 ? -value : value;
    var hashCode = 0;
    var signum = value < 0 ? -1 : 1;
    while (bigNumber != 0) {
      // Inline function 'kotlin.js.unsafeCast' call
      var chunk = Number(bigNumber & MASK);
      hashCode = imul(31, hashCode) + chunk | 0;
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    return obj1 === obj2;
  }
  function unboxIntrinsic(x) {
    var message = 'Should be lowered';
    throw IllegalStateException.new_kotlin_IllegalStateException_w47ei6_k$(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function createThis(ctor, box) {
    var self_0 = Object.create(ctor.prototype);
    boxApply(self_0, box);
    return self_0;
  }
  function boxApply(self_0, box) {
    if (box !== VOID) {
      Object.assign(self_0, box);
    }
  }
  function setPropertiesToThrowableInstance(this_, message, cause) {
    var errorInfo = calculateErrorInfo(Object.getPrototypeOf(this_));
    if ((errorInfo & 1) === 0) {
      var tmp;
      if (message == null) {
        var tmp_0;
        if (!(message === null)) {
          var tmp1_elvis_lhs = cause == null ? null : cause.toString();
          tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
        } else {
          tmp_0 = VOID;
        }
        tmp = tmp_0;
      } else {
        tmp = message;
      }
      this_.message = tmp;
    }
    if ((errorInfo & 2) === 0) {
      this_.cause = cause;
    }
    this_.name = Object.getPrototypeOf(this_).constructor.name;
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function THROW_NPE() {
    throw NullPointerException.new_kotlin_NullPointerException_q6jd54_k$();
  }
  function THROW_CCE() {
    throw ClassCastException.new_kotlin_ClassCastException_zhuhe1_k$();
  }
  function throwUninitializedPropertyAccessException(name) {
    throw UninitializedPropertyAccessException.new_kotlin_UninitializedPropertyAccessException_egi92l_k$('lateinit property ' + name + ' has not been initialized');
  }
  function get_ZERO() {
    _init_properties_longJs_kt__elc2w5();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_longJs_kt__elc2w5();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_longJs_kt__elc2w5();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_longJs_kt__elc2w5();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_longJs_kt__elc2w5();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_longJs_kt__elc2w5();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  function compare(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function add(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    var a48 = _this__u8e3s4.high_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.high_1 & 65535;
    var a16 = _this__u8e3s4.low_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.low_1 & 65535;
    var b48 = other.high_1 >>> 16 | 0;
    var b32 = other.high_1 & 65535;
    var b16 = other.low_1 >>> 16 | 0;
    var b00 = other.low_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return add(_this__u8e3s4, other.unaryMinus_6uz0qp_k$());
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.high_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.high_1 & 65535;
    var a16 = _this__u8e3s4.low_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.low_1 & 65535;
    var b48 = other.high_1 >>> 16 | 0;
    var b32 = other.high_1 & 65535;
    var b16 = other.low_1 >>> 16 | 0;
    var b00 = other.low_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    if (isZero(other)) {
      throw Exception.new_kotlin_Exception_hsqbop_k$('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(halfThis.div_c9tht9_k$(other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, rem.div_c9tht9_k$(other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = negate(_this__u8e3s4).div_c9tht9_k$(negate(other));
      } else {
        tmp = negate(negate(_this__u8e3s4).div_c9tht9_k$(other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(_this__u8e3s4.div_c9tht9_k$(negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function modulo(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return subtract(_this__u8e3s4, multiply(_this__u8e3s4.div_c9tht9_k$(other), other));
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_longJs_kt__elc2w5();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.low_1 << numBits_0, _this__u8e3s4.high_1 << numBits_0 | (_this__u8e3s4.low_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.low_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_longJs_kt__elc2w5();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.low_1 >>> numBits_0 | 0 | _this__u8e3s4.high_1 << (32 - numBits_0 | 0), _this__u8e3s4.high_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.high_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.high_1 >= 0 ? 0 : -1);
      }
    }
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    _init_properties_longJs_kt__elc2w5();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.low_1 >>> numBits_0 | 0 | _this__u8e3s4.high_1 << (32 - numBits_0 | 0), _this__u8e3s4.high_1 >>> numBits_0 | 0);
      } else {
        var tmp;
        if (numBits_0 === 32) {
          tmp = new Long(_this__u8e3s4.high_1, 0);
        } else {
          tmp = new Long(_this__u8e3s4.high_1 >>> (numBits_0 - 32 | 0) | 0, 0);
        }
        return tmp;
      }
    }
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.high_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_longJs_kt__elc2w5();
    if (radix < 2 || 36 < radix) {
      throw Exception.new_kotlin_Exception_hsqbop_k$('radix out of range: ' + radix);
    }
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = _this__u8e3s4.div_c9tht9_k$(radixLong);
        var rem = subtract(multiply(div, radixLong), _this__u8e3s4).toInt_1tsl84_k$();
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = rem_0.div_c9tht9_k$(radixToPower);
      var intval = subtract(rem_0, multiply(remDiv, radixToPower)).toInt_1tsl84_k$();
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.high_1 === other.high_1 && _this__u8e3s4.low_1 === other.low_1;
  }
  function hashCode_0(l) {
    _init_properties_longJs_kt__elc2w5();
    return l.low_1 ^ l.high_1;
  }
  function fromInt(value) {
    _init_properties_longJs_kt__elc2w5();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.high_1 < 0;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.high_1 === 0 && _this__u8e3s4.low_1 === 0;
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return (_this__u8e3s4.low_1 & 1) === 1;
  }
  function negate(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.unaryMinus_6uz0qp_k$();
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) < 0;
  }
  function fromNumber(value) {
    _init_properties_longJs_kt__elc2w5();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_longJs_kt__elc2w5();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_longJs_kt__elc2w5();
    return _this__u8e3s4.low_1 >= 0 ? _this__u8e3s4.low_1 : 4.294967296E9 + _this__u8e3s4.low_1;
  }
  var properties_initialized_longJs_kt_4syf89;
  function _init_properties_longJs_kt__elc2w5() {
    if (!properties_initialized_longJs_kt_4syf89) {
      properties_initialized_longJs_kt_4syf89 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
    }
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    var iid = kind === 'interface' ? generateInterfaceId() : VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor, iid: iid};
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    if (!(interfaces == null)) {
      var receiver = !equals(metadata.iid, VOID) ? ctor : ctor.prototype;
      receiver.$imask$ = implement(interfaces);
    }
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function toByte(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 24 >> 24;
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = a.toInt_1tsl84_k$();
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function numberToDouble(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return +a;
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberToLong(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  function numberToChar(a) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = numberToInt(a);
    var tmp$ret$0 = _UShort___init__impl__jigrne(toShort(this_0));
    return _Char___init__impl__6a9atx_0(tmp$ret$0);
  }
  function toLong(a) {
    return fromInt(a);
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function get_propertyRefClassMetadataCache() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return propertyRefClassMetadataCache;
  }
  var propertyRefClassMetadataCache;
  function metadataObject() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
  }
  function getPropertyCallableRef(name, paramCount, superType, getter, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    getter.get = getter;
    getter.set = setter;
    getter.callableName = name;
    // Inline function 'kotlin.js.unsafeCast' call
    return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), getInterfaceMaskFor(getter, superType));
  }
  function getPropertyRefClass(obj, metadata, imask) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    obj.$metadata$ = metadata;
    obj.constructor = obj;
    obj.$imask$ = imask;
    return obj;
  }
  function getKPropMetadata(paramCount, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
  }
  function getInterfaceMaskFor(obj, superType) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    var tmp0_elvis_lhs = obj.$imask$;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$2 = [superType];
      tmp = implement(tmp$ret$2);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var properties_initialized_reflectRuntime_kt_inkhwd;
  function _init_properties_reflectRuntime_kt__5r4uu3() {
    if (!properties_initialized_reflectRuntime_kt_inkhwd) {
      properties_initialized_reflectRuntime_kt_inkhwd = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
    }
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isInterface(obj, iface) {
    return isInterfaceImpl(obj, iface.$metadata$.iid);
  }
  function isInterfaceImpl(obj, iface) {
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = obj.$imask$;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var mask = tmp;
    return isBitSet(mask, iface);
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isComparable(value) {
    var type = typeof value;
    return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function calculateErrorInfo(proto) {
    var tmp0_safe_receiver = proto.constructor;
    var metadata = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.$metadata$;
    var tmp2_safe_receiver = metadata == null ? null : metadata.errorInfo;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp2_safe_receiver;
    }
    var result = 0;
    if (hasProp(proto, 'message'))
      result = result | 1;
    if (hasProp(proto, 'cause'))
      result = result | 2;
    if (!(result === 3)) {
      var parentProto = getPrototypeOf(proto);
      if (parentProto != Error.prototype) {
        result = result | calculateErrorInfo(parentProto);
      }
    }
    if (!(metadata == null)) {
      metadata.errorInfo = result;
    }
    return result;
  }
  function hasProp(proto, propName) {
    return proto.hasOwnProperty(propName);
  }
  function getPrototypeOf(obj) {
    return Object.getPrototypeOf(obj);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function toTypedArray(_this__u8e3s4) {
    return [].slice.call(_this__u8e3s4);
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      // Inline function 'kotlin.collections.copyOf.<anonymous>' call
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
    }
    return fillFrom(_this__u8e3s4, new Int32Array(newSize));
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return ArrayList.new_kotlin_collections_ArrayList_qfbsh5_k$(_this__u8e3s4);
  }
  function sort(_this__u8e3s4) {
    if (_this__u8e3s4.length > 1) {
      sortArray(_this__u8e3s4);
    }
  }
  function sortWith(_this__u8e3s4, comparator) {
    if (_this__u8e3s4.length > 1) {
      sortArrayWith(_this__u8e3s4, comparator);
    }
  }
  function fill(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_2.checkRangeIndexes_mmy49x_k$(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      // Inline function 'kotlin.collections.copyOf.<anonymous>' call
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function reverse(_this__u8e3s4) {
    var midPoint = (_this__u8e3s4.get_size_woubt6_k$() / 2 | 0) - 1 | 0;
    if (midPoint < 0)
      return Unit_instance;
    var reverseIndex = get_lastIndex_1(_this__u8e3s4);
    var inductionVariable = 0;
    if (inductionVariable <= midPoint)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = _this__u8e3s4.get_c1px32_k$(index);
        _this__u8e3s4.set_82063s_k$(index, _this__u8e3s4.get_c1px32_k$(reverseIndex));
        _this__u8e3s4.set_82063s_k$(reverseIndex, tmp);
        reverseIndex = reverseIndex - 1 | 0;
      }
       while (!(index === midPoint));
  }
  function digitToIntImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    var index = binarySearchRange(Digit_getInstance().rangeStart_1, ch);
    var diff = ch - Digit_getInstance().rangeStart_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  var Digit_instance;
  function Digit_getInstance() {
    if (Digit_instance === VOID)
      new Digit();
    return Digit_instance;
  }
  function isWhitespaceImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function terminateCollectionToArray(collectionSize, array) {
    return array;
  }
  function arrayOfNulls(reference, size) {
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return fillArrayVal(Array(size), null);
  }
  function shuffled(_this__u8e3s4) {
    // Inline function 'kotlin.apply' call
    var this_0 = toMutableList_0(_this__u8e3s4);
    // Inline function 'kotlin.collections.shuffled.<anonymous>' call
    shuffle_0(this_0);
    return this_0;
  }
  function listOf(element) {
    return arrayListOf([element]);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function sort_0(_this__u8e3s4) {
    collectionsSort(_this__u8e3s4, naturalOrder());
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function sortWith_0(_this__u8e3s4, comparator) {
    collectionsSort(_this__u8e3s4, comparator);
  }
  function shuffle_0(_this__u8e3s4) {
    return shuffle(_this__u8e3s4, Default_getInstance());
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function collectionsSort(list, comparator) {
    if (list.get_size_woubt6_k$() <= 1)
      return Unit_instance;
    var array = copyToArray(list);
    sortArrayWith(array, comparator);
    var inductionVariable = 0;
    var last = array.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.set_82063s_k$(i, array[i]);
      }
       while (inductionVariable < last);
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_2.checkRangeIndexes_mmy49x_k$(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_2.checkRangeIndexes_mmy49x_k$(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      // Inline function 'kotlin.collections.arrayOfUninitializedElements.<anonymous>' call
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return fillArrayVal(Array(capacity), null);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function resetAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[index] = null;
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    if (Companion_instance_0 === VOID)
      new Companion_0();
    return Companion_instance_0;
  }
  function increaseLength($this, amount) {
    var previous = $this.get_size_woubt6_k$();
    // Inline function 'kotlin.js.asDynamic' call
    $this.array_1.length = $this.get_size_woubt6_k$() + amount | 0;
    return previous;
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.collections.ArrayList.rangeCheck.<anonymous>' call
    Companion_instance_2.checkElementIndex_s0yg86_k$(index, $this.get_size_woubt6_k$());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.collections.ArrayList.insertionRangeCheck.<anonymous>' call
    Companion_instance_2.checkPositionIndex_w4k0on_k$(index, $this.get_size_woubt6_k$());
    return index;
  }
  var _stableSortingIsSupported;
  function sortArrayWith(array, comparator) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArrayWith$lambda(comparator);
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex_0(array), comparator);
    }
  }
  function sortArray(array) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArray$lambda;
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex_0(array), naturalOrder());
    }
  }
  function getStableSortingIsSupported() {
    var tmp0_safe_receiver = _stableSortingIsSupported;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    _stableSortingIsSupported = false;
    // Inline function 'kotlin.js.unsafeCast' call
    var array = [];
    var inductionVariable = 0;
    if (inductionVariable < 600)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        array.push(index);
      }
       while (inductionVariable < 600);
    var comparison = getStableSortingIsSupported$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
    var inductionVariable_0 = 1;
    var last = array.length;
    if (inductionVariable_0 < last)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = array[index_0 - 1 | 0];
        var b = array[index_0];
        if ((a & 3) === (b & 3) && a >= b)
          return false;
      }
       while (inductionVariable_0 < last);
    _stableSortingIsSupported = true;
    return true;
  }
  function mergeSort(array, start, endInclusive, comparator) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = array.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var buffer = fillArrayVal(Array(size), null);
    var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
    if (!(result === array)) {
      var inductionVariable = start;
      if (inductionVariable <= endInclusive)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          array[i] = result[i];
        }
         while (!(i === endInclusive));
    }
  }
  function mergeSort_0(array, buffer, start, end, comparator) {
    if (start === end) {
      return array;
    }
    var median = (start + end | 0) / 2 | 0;
    var left = mergeSort_0(array, buffer, start, median, comparator);
    var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
    var target = left === buffer ? array : buffer;
    var leftIndex = start;
    var rightIndex = median + 1 | 0;
    var inductionVariable = start;
    if (inductionVariable <= end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (leftIndex <= median && rightIndex <= end) {
          var leftValue = left[leftIndex];
          var rightValue = right[rightIndex];
          if (comparator.compare(leftValue, rightValue) <= 0) {
            target[i] = leftValue;
            leftIndex = leftIndex + 1 | 0;
          } else {
            target[i] = rightValue;
            rightIndex = rightIndex + 1 | 0;
          }
        } else if (leftIndex <= median) {
          target[i] = left[leftIndex];
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = right[rightIndex];
          rightIndex = rightIndex + 1 | 0;
        }
      }
       while (!(i === end));
    return target;
  }
  function sortArrayWith$lambda($comparator) {
    return (a, b) => $comparator.compare(a, b);
  }
  function sortArray$lambda(a, b) {
    return compareTo(a, b);
  }
  function getStableSortingIsSupported$lambda(a, b) {
    return (a & 3) - (b & 3) | 0;
  }
  function init_kotlin_collections_HashMap(_this__u8e3s4) {
    _this__u8e3s4.entriesView_1 = null;
  }
  function init_kotlin_collections_HashSet(_this__u8e3s4) {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.map_1.modCount_1 === $this.expectedModCount_1))
      throw ConcurrentModificationException.new_kotlin_ConcurrentModificationException_snpq2y_k$('The backing map has been modified after this entry was obtained.');
  }
  function _get_capacity__a9k9f3($this) {
    return $this.keysArray_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.hashArray_1.length;
  }
  function registerModification($this) {
    $this.modCount_1 = $this.modCount_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.length_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.length_1 | 0;
    var gaps = $this.length_1 - $this.get_size_woubt6_k$() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException.new_kotlin_RuntimeException_xu1s8h_k$('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_2.newCapacity_k5ozfy_k$(_get_capacity__a9k9f3($this), minCapacity);
      $this.keysArray_1 = copyOfUninitializedElements($this.keysArray_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.valuesArray_1;
      tmp.valuesArray_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.presenceArray_1 = copyOf($this.presenceArray_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_1, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.valuesArray_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.valuesArray_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode(key), -1640531527) >>> $this.hashShift_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.valuesArray_1;
    while (i < $this.length_1) {
      var hash = $this.presenceArray_1[i];
      if (hash >= 0) {
        $this.keysArray_1[j] = $this.keysArray_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.presenceArray_1[j] = hash;
          $this.hashArray_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.keysArray_1, j, $this.length_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.length_1);
    }
    $this.length_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.length_1 > $this._size_1) {
      compact($this, false);
    }
    $this.hashArray_1 = new Int32Array(newHashSize);
    $this.hashShift_1 = computeShift(Companion_instance_1, newHashSize);
    var i = 0;
    while (i < $this.length_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException.new_kotlin_IllegalStateException_w47ei6_k$('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.keysArray_1[i]);
    var probesLeft = $this.maxProbeDistance_1;
    while (true) {
      var index = $this.hashArray_1[hash_0];
      if (index === 0) {
        $this.hashArray_1[hash_0] = i + 1 | 0;
        $this.presenceArray_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.maxProbeDistance_1;
    while (true) {
      var index = $this.hashArray_1[hash_0];
      if (index === 0)
        return -1;
      if (index > 0 && equals($this.keysArray_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findValue($this, value) {
    var i = $this.length_1;
    $l$loop: while (true) {
      i = i - 1 | 0;
      if (!(i >= 0)) {
        break $l$loop;
      }
      if ($this.presenceArray_1[i] >= 0 && equals(ensureNotNull($this.valuesArray_1)[i], value))
        return i;
    }
    return -1;
  }
  function addKey($this, key) {
    $this.checkIsMutable_h5js84_k$();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.maxProbeDistance_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.hashArray_1[hash_0];
        if (index <= 0) {
          if ($this.length_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.length_1;
          $this.length_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.keysArray_1[putIndex] = key;
          $this.presenceArray_1[putIndex] = hash_0;
          $this.hashArray_1[hash_0] = putIndex + 1 | 0;
          $this._size_1 = $this._size_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.maxProbeDistance_1)
            $this.maxProbeDistance_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.keysArray_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function removeEntryAt($this, index) {
    resetAt($this.keysArray_1, index);
    var tmp0_safe_receiver = $this.valuesArray_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetAt(tmp0_safe_receiver, index);
    }
    removeHashAt($this, $this.presenceArray_1[index]);
    $this.presenceArray_1[index] = -1;
    $this._size_1 = $this._size_1 - 1 | 0;
    registerModification($this);
  }
  function removeHashAt($this, removedHash) {
    var hash_0 = removedHash;
    var hole = removedHash;
    var probeDistance = 0;
    var patchAttemptsLeft = coerceAtMost(imul($this.maxProbeDistance_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
    while (true) {
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > $this.maxProbeDistance_1) {
        $this.hashArray_1[hole] = 0;
        return Unit_instance;
      }
      var index = $this.hashArray_1[hash_0];
      if (index === 0) {
        $this.hashArray_1[hole] = 0;
        return Unit_instance;
      }
      if (index < 0) {
        $this.hashArray_1[hole] = -1;
        hole = hash_0;
        probeDistance = 0;
      } else {
        var otherHash = hash($this, $this.keysArray_1[index - 1 | 0]);
        if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
          $this.hashArray_1[hole] = index;
          $this.presenceArray_1[index - 1 | 0] = hole;
          hole = hash_0;
          probeDistance = 0;
        }
      }
      patchAttemptsLeft = patchAttemptsLeft - 1 | 0;
      if (patchAttemptsLeft < 0) {
        $this.hashArray_1[hole] = -1;
        return Unit_instance;
      }
    }
  }
  function contentEquals($this, other) {
    return $this._size_1 === other.get_size_woubt6_k$() && $this.containsAllEntries_m9iqdx_k$(other.get_entries_p20ztl_k$());
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    return Companion_instance_1;
  }
  function init_kotlin_collections_LinkedHashMap(_this__u8e3s4) {
  }
  function init_kotlin_Exception(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_1);
  }
  function init_kotlin_IllegalArgumentException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_IllegalStateException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_UnsupportedOperationException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_RuntimeException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_2);
  }
  function init_kotlin_NoSuchElementException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_IndexOutOfBoundsException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_ConcurrentModificationException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_ArithmeticException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_NullPointerException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_ClassCastException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function init_kotlin_UninitializedPropertyAccessException(_this__u8e3s4) {
    captureStack(_this__u8e3s4, _this__u8e3s4.$throwableCtor_3);
  }
  function lazy(initializer) {
    return new UnsafeLazyImpl(initializer);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function abs(n) {
    return n < 0 ? -n | 0 | 0 : n;
  }
  function roundToInt(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Cannot round NaN value.');
    } else if (_this__u8e3s4 > 2147483647) {
      tmp = 2147483647;
    } else if (_this__u8e3s4 < -2147483648) {
      tmp = -2147483648;
    } else {
      tmp = numberToInt(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function get_INV_2_26() {
    _init_properties_PlatformRandom_kt__6kjv62();
    return INV_2_26;
  }
  var INV_2_26;
  function get_INV_2_53() {
    _init_properties_PlatformRandom_kt__6kjv62();
    return INV_2_53;
  }
  var INV_2_53;
  function doubleFromParts(hi26, low27) {
    _init_properties_PlatformRandom_kt__6kjv62();
    return hi26 * get_INV_2_26() + low27 * get_INV_2_53();
  }
  function defaultPlatformRandom() {
    _init_properties_PlatformRandom_kt__6kjv62();
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
    return Random_1(tmp$ret$0);
  }
  var properties_initialized_PlatformRandom_kt_uibhw8;
  function _init_properties_PlatformRandom_kt__6kjv62() {
    if (!properties_initialized_PlatformRandom_kt_uibhw8) {
      properties_initialized_PlatformRandom_kt_uibhw8 = true;
      // Inline function 'kotlin.math.pow' call
      INV_2_26 = Math.pow(2.0, -26);
      // Inline function 'kotlin.math.pow' call
      INV_2_53 = Math.pow(2.0, -53);
    }
  }
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charSequenceGet(uppercase, 0);
  }
  function isWhitespace(_this__u8e3s4) {
    return isWhitespaceImpl(_this__u8e3s4);
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function digitOf(char, radix) {
    // Inline function 'kotlin.let' call
    // Inline function 'kotlin.text.digitOf.<anonymous>' call
    var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
    return it >= radix ? -1 : it;
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  function AbstractCollection$toString$lambda(this$0) {
    return (it) => it === this$0 ? '(this Collection)' : toString_0(it);
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    return Companion_instance_2;
  }
  function toString_2($this, entry) {
    return toString_3($this, entry.get_key_18j28a_k$()) + '=' + toString_3($this, entry.get_value_j01efc_k$());
  }
  function toString_3($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.get_entries_p20ztl_k$();
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'kotlin.collections.AbstractMap.implFindEntry.<anonymous>' call
        if (equals(element.get_key_18j28a_k$(), key)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function AbstractMap$toString$lambda(this$0) {
    return (it) => toString_2(this$0, it);
  }
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function ensureCapacity_0($this, minCapacity) {
    if (minCapacity < 0)
      throw IllegalStateException.new_kotlin_IllegalStateException_w47ei6_k$('Deque is too big.');
    if (minCapacity <= $this.elementData_1.length)
      return Unit_instance;
    if ($this.elementData_1 === Companion_getInstance_5().emptyElementData_1) {
      var tmp = $this;
      // Inline function 'kotlin.arrayOfNulls' call
      var size = coerceAtLeast(minCapacity, 10);
      tmp.elementData_1 = fillArrayVal(Array(size), null);
      return Unit_instance;
    }
    var newCapacity = Companion_instance_2.newCapacity_k5ozfy_k$($this.elementData_1.length, minCapacity);
    copyElements($this, newCapacity);
  }
  function copyElements($this, newCapacity) {
    // Inline function 'kotlin.arrayOfNulls' call
    var newElements = fillArrayVal(Array(newCapacity), null);
    var tmp1 = $this.elementData_1;
    var tmp4 = $this.head_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = $this.elementData_1.length;
    arrayCopy(tmp1, newElements, 0, tmp4, endIndex);
    var tmp6 = $this.elementData_1;
    var tmp8 = $this.elementData_1.length - $this.head_1 | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_0 = $this.head_1;
    arrayCopy(tmp6, newElements, tmp8, 0, endIndex_0);
    $this.head_1 = 0;
    $this.elementData_1 = newElements;
  }
  function positiveMod($this, index) {
    return index >= $this.elementData_1.length ? index - $this.elementData_1.length | 0 : index;
  }
  function incremented($this, index) {
    return index === get_lastIndex_0($this.elementData_1) ? 0 : index + 1 | 0;
  }
  function decremented($this, index) {
    return index === 0 ? get_lastIndex_0($this.elementData_1) : index - 1 | 0;
  }
  function copyCollectionElements($this, internalIndex, elements) {
    var iterator = elements.iterator_jk1svi_k$();
    var inductionVariable = internalIndex;
    var last = $this.elementData_1.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!iterator.hasNext_bitz1p_k$())
          break $l$loop;
        $this.elementData_1[index] = iterator.next_20eer_k$();
      }
       while (inductionVariable < last);
    var inductionVariable_0 = 0;
    var last_0 = $this.head_1;
    if (inductionVariable_0 < last_0)
      $l$loop_0: do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (!iterator.hasNext_bitz1p_k$())
          break $l$loop_0;
        $this.elementData_1[index_0] = iterator.next_20eer_k$();
      }
       while (inductionVariable_0 < last_0);
    $this.size_1 = $this.size_1 + elements.get_size_woubt6_k$() | 0;
  }
  function nullifyNonEmpty($this, internalFromIndex, internalToIndex) {
    if (internalFromIndex < internalToIndex) {
      fill($this.elementData_1, null, internalFromIndex, internalToIndex);
    } else {
      fill($this.elementData_1, null, internalFromIndex, $this.elementData_1.length);
      fill($this.elementData_1, null, 0, internalToIndex);
    }
  }
  function registerModification_0($this) {
    $this.modCount_1 = $this.modCount_1 + 1 | 0;
  }
  var Companion_instance_5;
  function Companion_getInstance_5() {
    if (Companion_instance_5 === VOID)
      new Companion_5();
    return Companion_instance_5;
  }
  function init_kotlin_collections_ArrayDeque(_this__u8e3s4) {
    Companion_getInstance_5();
    _this__u8e3s4.head_1 = 0;
    _this__u8e3s4.size_1 = 0;
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.isEmpty_y1axqb_k$()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.get_size_woubt6_k$();
    var destination = fillArrayVal(Array(size), null);
    var iterator = collection.iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.next_20eer_k$();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function get_indices_0(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.get_size_woubt6_k$() - 1 | 0);
  }
  function shuffled_0(_this__u8e3s4, random) {
    // Inline function 'kotlin.apply' call
    var this_0 = toMutableList_0(_this__u8e3s4);
    // Inline function 'kotlin.collections.shuffled.<anonymous>' call
    shuffle(this_0, random);
    return this_0;
  }
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance === VOID)
      new EmptyList();
    return EmptyList_instance;
  }
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return _this__u8e3s4.get_size_woubt6_k$() - 1 | 0;
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.get_size_woubt6_k$()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.get_c1px32_k$(0));
      default:
        return _this__u8e3s4;
    }
  }
  function arrayListOf(elements) {
    return elements.length === 0 ? ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$() : ArrayList.new_kotlin_collections_ArrayList_nk3udn_k$(new ArrayAsCollection(elements, true));
  }
  function throwIndexOverflow() {
    throw ArithmeticException.new_kotlin_ArithmeticException_y2sjkx_k$('Index overflow has happened.');
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.get_size_woubt6_k$();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function mapOf(pairs) {
    return pairs.length > 0 ? toMap(pairs, LinkedHashMap.new_kotlin_collections_LinkedHashMap_31p40q_k$(mapCapacity(pairs.length))) : emptyMap();
  }
  function toMap(_this__u8e3s4, destination) {
    // Inline function 'kotlin.apply' call
    // Inline function 'kotlin.collections.toMap.<anonymous>' call
    putAll(destination, _this__u8e3s4);
    return destination;
  }
  function emptyMap() {
    var tmp = EmptyMap_getInstance();
    return isInterface(tmp, KtMap) ? tmp : THROW_CCE();
  }
  function putAll(_this__u8e3s4, pairs) {
    var inductionVariable = 0;
    var last = pairs.length;
    while (inductionVariable < last) {
      var _destruct__k2r9zo = pairs[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var key = _destruct__k2r9zo.component1_7eebsc_k$();
      var value = _destruct__k2r9zo.component2_7eebsb_k$();
      _this__u8e3s4.put_4fpzoq_k$(key, value);
    }
  }
  var EmptyMap_instance;
  function EmptyMap_getInstance() {
    if (EmptyMap_instance === VOID)
      new EmptyMap();
    return EmptyMap_instance;
  }
  function removeAll(_this__u8e3s4, predicate) {
    return filterInPlace(_this__u8e3s4, predicate, true);
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.addAll_h3ej1q_k$(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var item = _iterator__ex2g4s.next_20eer_k$();
        if (_this__u8e3s4.add_utx5q5_k$(item))
          result = true;
      }
      return result;
    }
  }
  function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
    if (!isInterface(_this__u8e3s4, RandomAccess)) {
      return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
    }
    var writeIndex = 0;
    var inductionVariable = 0;
    var last = get_lastIndex_1(_this__u8e3s4);
    if (inductionVariable <= last)
      $l$loop: do {
        var readIndex = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = _this__u8e3s4.get_c1px32_k$(readIndex);
        if (predicate(element) === predicateResultToRemove)
          continue $l$loop;
        if (!(writeIndex === readIndex)) {
          _this__u8e3s4.set_82063s_k$(writeIndex, element);
        }
        writeIndex = writeIndex + 1 | 0;
      }
       while (!(readIndex === last));
    if (writeIndex < _this__u8e3s4.get_size_woubt6_k$()) {
      var inductionVariable_0 = get_lastIndex_1(_this__u8e3s4);
      var last_0 = writeIndex;
      if (last_0 <= inductionVariable_0)
        do {
          var removeIndex = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          _this__u8e3s4.removeAt_6niowx_k$(removeIndex);
        }
         while (!(removeIndex === last_0));
      return true;
    } else {
      return false;
    }
  }
  function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
    var result = false;
    // Inline function 'kotlin.with' call
    // Inline function 'kotlin.collections.filterInPlace.<anonymous>' call
    var $this$with = _this__u8e3s4.iterator_jk1svi_k$();
    while ($this$with.hasNext_bitz1p_k$())
      if (predicate($this$with.next_20eer_k$()) === predicateResultToRemove) {
        $this$with.remove_ldkf9o_k$();
        result = true;
      }
    return result;
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet.new_kotlin_collections_HashSet_9nbh5e_k$(mapCapacity(elements.length)));
  }
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance === VOID)
      new EmptySet();
    return EmptySet_instance;
  }
  function naturalOrder() {
    var tmp = NaturalOrderComparator_instance;
    return isInterface(tmp, Comparator) ? tmp : THROW_CCE();
  }
  var NaturalOrderComparator_instance;
  function NaturalOrderComparator_getInstance() {
    return NaturalOrderComparator_instance;
  }
  function compareValues(a, b) {
    if (a === b)
      return 0;
    if (a == null)
      return -1;
    if (b == null)
      return 1;
    return compareTo((!(a == null) ? isComparable(a) : false) ? a : THROW_CCE(), b);
  }
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  var Default_instance;
  function Default_getInstance() {
    if (Default_instance === VOID)
      Default.new_kotlin_random_Random_Default_8g3dj6_k$();
    return Default_instance;
  }
  function Random_0(seed) {
    return XorWowRandom.new_kotlin_random_XorWowRandom_ms64yk_k$(seed.toInt_1tsl84_k$(), seed.shr_9fl3wl_k$(32).toInt_1tsl84_k$());
  }
  function Random_1(seed) {
    return XorWowRandom.new_kotlin_random_XorWowRandom_ms64yk_k$(seed, seed >> 31);
  }
  function checkRangeBounds(from, until) {
    var tmp;
    if (!(until > from)) {
      // Inline function 'kotlin.random.checkRangeBounds.<anonymous>' call
      var message = boundsErrorMessage(from, until);
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
    }
    return tmp;
  }
  function fastLog2(value) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return 31 - clz32(value) | 0;
  }
  function checkRangeBounds_0(from, until) {
    var tmp;
    if (!(until.compareTo_222nlo_k$(from) > 0)) {
      // Inline function 'kotlin.random.checkRangeBounds.<anonymous>' call
      var message = boundsErrorMessage(from, until);
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
    }
    return tmp;
  }
  function boundsErrorMessage(from, until) {
    return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
  }
  function takeUpperBits(_this__u8e3s4, bitCount) {
    return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
  }
  var Companion_instance_6;
  function Companion_getInstance_6() {
    if (Companion_instance_6 === VOID)
      new Companion_6();
    return Companion_instance_6;
  }
  var Companion_instance_7;
  function Companion_getInstance_7() {
    if (Companion_instance_7 === VOID)
      new Companion_7();
    return Companion_instance_7;
  }
  var Companion_instance_8;
  function Companion_getInstance_8() {
    return Companion_instance_8;
  }
  function checkStepIsPositive(isPositive, step) {
    if (!isPositive)
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$('Step must be positive, was: ' + toString_1(step) + '.');
  }
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.append_jgojdo_k$(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.append_jgojdo_k$(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.append_58al37_k$(element.value_1);
        else {
          _this__u8e3s4.append_jgojdo_k$(toString_1(element));
        }
      }
    }
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = toString(thisUpper).toLowerCase();
      var tmp_0 = charSequenceGet(tmp$ret$2, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$6 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charSequenceGet(tmp$ret$6, 0);
    }
    return tmp;
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charSequenceGet(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charSequenceGet(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function get_indices_1(_this__u8e3s4) {
    return numberRangeToNumber(0, charSequenceLength(_this__u8e3s4) - 1 | 0);
  }
  function contains_0(_this__u8e3s4, char, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return indexOf_1(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
  }
  function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    if (delimiters.length === 1) {
      var delimiter = delimiters[0];
      // Inline function 'kotlin.text.isEmpty' call
      if (!(charSequenceLength(delimiter) === 0)) {
        return split_0(_this__u8e3s4, delimiter, ignoreCase, limit);
      }
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s.next_20eer_k$();
      // Inline function 'kotlin.text.split.<anonymous>' call
      var tmp$ret$1 = substring(_this__u8e3s4, item);
      destination.add_utx5q5_k$(tmp$ret$1);
    }
    return destination;
  }
  function substringAfter(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = indexOf_2(_this__u8e3s4, delimiter);
    var tmp;
    if (index === -1) {
      tmp = missingDelimiterValue;
    } else {
      var tmp1 = index + delimiter.length | 0;
      // Inline function 'kotlin.text.substring' call
      var endIndex = _this__u8e3s4.length;
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.substring(tmp1, endIndex);
    }
    return tmp;
  }
  function indexOf_1(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function trim(_this__u8e3s4) {
    // Inline function 'kotlin.text.trim' call
    var startIndex = 0;
    var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
    var startFound = false;
    $l$loop: while (startIndex <= endIndex) {
      var index = !startFound ? startIndex : endIndex;
      // Inline function 'kotlin.text.trim.stub_for_inlining' call
      var p0 = charSequenceGet(_this__u8e3s4, index);
      var match = isWhitespace(p0);
      if (!startFound) {
        if (!match)
          startFound = true;
        else
          startIndex = startIndex + 1 | 0;
      } else {
        if (!match)
          break $l$loop;
        else
          endIndex = endIndex - 1 | 0;
      }
    }
    return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
  }
  function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
    requireNonNegativeLimit(limit);
    var currentOffset = 0;
    var nextIndex = indexOf_2(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    if (nextIndex === -1 || limit === 1) {
      return listOf(toString_1(_this__u8e3s4));
    }
    var isLimited = limit > 0;
    var result = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(isLimited ? coerceAtMost(limit, 10) : 10);
    $l$loop: do {
      var tmp1 = currentOffset;
      // Inline function 'kotlin.text.substring' call
      var endIndex = nextIndex;
      var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp1, endIndex));
      result.add_utx5q5_k$(tmp$ret$0);
      currentOffset = nextIndex + delimiter.length | 0;
      if (isLimited && result.get_size_woubt6_k$() === (limit - 1 | 0))
        break $l$loop;
      nextIndex = indexOf_2(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    }
     while (!(nextIndex === -1));
    var tmp4 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = charSequenceLength(_this__u8e3s4);
    var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp4, endIndex_0));
    result.add_utx5q5_k$(tmp$ret$1);
    return result;
  }
  function substring(_this__u8e3s4, range) {
    return toString_1(charSequenceSubSequence(_this__u8e3s4, range.get_start_iypx6h_k$(), range.get_endInclusive_r07xpi_k$() + 1 | 0));
  }
  function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    requireNonNegativeLimit(limit);
    var delimitersList = asList(delimiters);
    return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimitersList, ignoreCase));
  }
  function indexOf_2(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_3(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(string, startIndex);
    }
    return tmp;
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_2(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$4;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            // Inline function 'kotlin.text.indexOfAny.<anonymous>' call
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$4 = true;
              break $l$block;
            }
          }
          tmp$ret$4 = false;
        }
        if (tmp$ret$4)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function requireNonNegativeLimit(limit) {
    var tmp;
    if (!(limit >= 0)) {
      // Inline function 'kotlin.text.requireNonNegativeLimit.<anonymous>' call
      var message = 'Limit must be non-negative, but was ' + limit;
      throw IllegalArgumentException.new_kotlin_IllegalArgumentException_sfqr8_k$(toString_1(message));
    }
    return tmp;
  }
  function calcNext($this) {
    if ($this.nextSearchIndex_1 < 0) {
      $this.nextState_1 = 0;
      $this.nextItem_1 = null;
    } else {
      var tmp;
      var tmp_0;
      if ($this.this$0__1.limit_1 > 0) {
        $this.counter_1 = $this.counter_1 + 1 | 0;
        tmp_0 = $this.counter_1 >= $this.this$0__1.limit_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        tmp = $this.nextSearchIndex_1 > charSequenceLength($this.this$0__1.input_1);
      }
      if (tmp) {
        $this.nextItem_1 = numberRangeToNumber($this.currentStartIndex_1, get_lastIndex_2($this.this$0__1.input_1));
        $this.nextSearchIndex_1 = -1;
      } else {
        var match = $this.this$0__1.getNextMatch_1($this.this$0__1.input_1, $this.nextSearchIndex_1);
        if (match == null) {
          $this.nextItem_1 = numberRangeToNumber($this.currentStartIndex_1, get_lastIndex_2($this.this$0__1.input_1));
          $this.nextSearchIndex_1 = -1;
        } else {
          var index = match.component1_7eebsc_k$();
          var length = match.component2_7eebsb_k$();
          $this.nextItem_1 = until($this.currentStartIndex_1, index);
          $this.currentStartIndex_1 = index + length | 0;
          $this.nextSearchIndex_1 = $this.currentStartIndex_1 + (length === 0 ? 1 : 0) | 0;
        }
      }
      $this.nextState_1 = 1;
    }
  }
  function findAnyOf(_this__u8e3s4, strings, startIndex, ignoreCase, last) {
    if (!ignoreCase && strings.get_size_woubt6_k$() === 1) {
      var string = single_0(strings);
      var index = !last ? indexOf_2(_this__u8e3s4, string, startIndex) : lastIndexOf(_this__u8e3s4, string, startIndex);
      return index < 0 ? null : to(index, string);
    }
    var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), charSequenceLength(_this__u8e3s4)) : downTo(coerceAtMost(startIndex, get_lastIndex_2(_this__u8e3s4)), 0);
    if (typeof _this__u8e3s4 === 'string') {
      var inductionVariable = indices.first_1;
      var last_0 = indices.last_1;
      var step = indices.step_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index_0 = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          var tmp$ret$1;
          $l$block: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var _iterator__ex2g4s = strings.iterator_jk1svi_k$();
            while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
              var element = _iterator__ex2g4s.next_20eer_k$();
              // Inline function 'kotlin.text.findAnyOf.<anonymous>' call
              if (regionMatches(element, 0, _this__u8e3s4, index_0, element.length, ignoreCase)) {
                tmp$ret$1 = element;
                break $l$block;
              }
            }
            tmp$ret$1 = null;
          }
          var matchingString = tmp$ret$1;
          if (!(matchingString == null))
            return to(index_0, matchingString);
        }
         while (!(index_0 === last_0));
    } else {
      var inductionVariable_0 = indices.first_1;
      var last_1 = indices.last_1;
      var step_0 = indices.step_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_1 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          var tmp$ret$3;
          $l$block_0: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var _iterator__ex2g4s_0 = strings.iterator_jk1svi_k$();
            while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
              var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
              // Inline function 'kotlin.text.findAnyOf.<anonymous>' call
              if (regionMatchesImpl(element_0, 0, _this__u8e3s4, index_1, element_0.length, ignoreCase)) {
                tmp$ret$3 = element_0;
                break $l$block_0;
              }
            }
            tmp$ret$3 = null;
          }
          var matchingString_0 = tmp$ret$3;
          if (!(matchingString_0 == null))
            return to(index_1, matchingString_0);
        }
         while (!(index_1 === last_1));
    }
    return null;
  }
  function indexOf_3(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
    last = last === VOID ? false : last;
    var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_2(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
    var tmp;
    if (typeof _this__u8e3s4 === 'string') {
      tmp = typeof other === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable = indices.first_1;
      var last_0 = indices.last_1;
      var step = indices.step_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
            return index;
        }
         while (!(index === last_0));
    } else {
      var inductionVariable_0 = indices.first_1;
      var last_1 = indices.last_1;
      var step_0 = indices.step_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
            return index_0;
        }
         while (!(index_0 === last_1));
    }
    return -1;
  }
  function get_lastIndex_2(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function lastIndexOf(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? get_lastIndex_2(_this__u8e3s4) : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_3(_this__u8e3s4, string, startIndex, 0, ignoreCase, true);
    } else {
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.lastIndexOf(string, startIndex);
    }
    return tmp;
  }
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function rangesDelimitedBy$lambda($delimitersList, $ignoreCase) {
    return ($this$DelimitedRangesSequence, currentIndex) => {
      var tmp0_safe_receiver = findAnyOf($this$DelimitedRangesSequence, $delimitersList, currentIndex, $ignoreCase, false);
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.text.rangesDelimitedBy.<anonymous>.<anonymous>' call
        tmp = to(tmp0_safe_receiver.first_1, tmp0_safe_receiver.second_1.length);
      }
      return tmp;
    };
  }
  var UNINITIALIZED_VALUE_instance;
  function UNINITIALIZED_VALUE_getInstance() {
    return UNINITIALIZED_VALUE_instance;
  }
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function _UShort___init__impl__jigrne(data) {
    return data;
  }
  function _UShort___get_data__impl__g0245($this) {
    return $this;
  }
  function get_DICKEN() {
    _init_properties_App_kt__fk8usv();
    return DICKEN;
  }
  var DICKEN;
  function get_DICKEN_NAMEN() {
    _init_properties_App_kt__fk8usv();
    return DICKEN_NAMEN;
  }
  var DICKEN_NAMEN;
  function get_LOB() {
    _init_properties_App_kt__fk8usv();
    return LOB;
  }
  var LOB;
  function get_AUFGABEN() {
    _init_properties_App_kt__fk8usv();
    return AUFGABEN;
  }
  var AUFGABEN;
  var SPIEGEL_ORT;
  function werkzeugOrt(werkzeug) {
    _init_properties_App_kt__fk8usv();
    var platz = get_WERKZEUG_REIHE().indexOf_si1fv9_k$(werkzeug);
    return new Pair((platz % 2 | 0) === 0 ? 68.0 : 164.0, 180.0 + imul(platz / 2 | 0, 94));
  }
  function farbOrt(i) {
    _init_properties_App_kt__fk8usv();
    return new Pair(275.0 + imul(i, 62), 878.0);
  }
  function dickeOrt(i) {
    _init_properties_App_kt__fk8usv();
    return new Pair(listOf_0([44.0, 82.0, 130.0, 184.0]).get_c1px32_k$(i), 794.0);
  }
  function reiterOrt(i) {
    _init_properties_App_kt__fk8usv();
    return new Pair(1364 + 27.5 + imul(i, 55), 136.0);
  }
  function vorlageOrt(i) {
    _init_properties_App_kt__fk8usv();
    return new Pair((i % 2 | 0) === 0 ? 1422.0 : 1526.0, 262.0 + imul(i / 2 | 0, 148));
  }
  function kleksTick($this) {
    var f = faktor($this);
    if ($this.breit_1 && $this.modus_1 === 0) {
      $this.host_1.neuZeichnen_wdfkda_k$(numberToInt(ox($this) + $this.bx0__1 * f), numberToInt(oy($this) + 12 * f), numberToInt(124 * f), numberToInt((100.0 + 4) * f));
    } else {
      $this.host_1.neuZeichnen_wdfkda_k$(numberToInt(ox($this) + 1440 * f), numberToInt(oy($this) + 810 * f), numberToInt(160 * f), numberToInt(140 * f));
    }
    if (jetztMs().compareTo_222nlo_k$($this.kleksBis_1) > 0) {
      $this.kleksTimer_1.stop_pnug4y_k$();
    }
  }
  function faktor($this) {
    var tmp0 = $this.host_1.get_breite_bkmc8e_k$() / 1600;
    // Inline function 'kotlin.math.min' call
    var b = $this.host_1.get_hoehe_isl2fm_k$() / 960;
    // Inline function 'kotlin.math.max' call
    var b_0 = Math.min(tmp0, b);
    return Math.max(0.05, b_0);
  }
  function ordne($this) {
    $this.breit_1 = (true && $this.host_1.get_breite_bkmc8e_k$() >= $this.host_1.get_hoehe_isl2fm_k$() * 1.72);
    if (!$this.breit_1) {
      $this.bx0__1 = 232;
      $this.by0__1 = 100;
      $this.bm_1 = 1.0;
      $this.randL_1 = 0.0;
      $this.randR_1 = 1600;
      return Unit_instance;
    }
    // Inline function 'kotlin.math.min' call
    var a = $this.host_1.get_breite_bkmc8e_k$() / faktor($this);
    var w = Math.min(a, 2400.0);
    $this.randL_1 = (1600 - w) / 2;
    $this.randR_1 = $this.randL_1 + w;
    $this.seitenMass_1 = coerceIn_1((w - 60 - 1173) / 900.0, 0.75, 1.0);
    var platzB = w - 60 - 900 * $this.seitenMass_1;
    var platzH = 960 - 48.0 - 2 * 100.0;
    var tmp = $this;
    var tmp2 = platzB / 1116;
    // Inline function 'kotlin.math.min' call
    var b = platzH / 700;
    tmp.bm_1 = Math.min(tmp2, b);
    $this.bx0__1 = $this.randL_1 + 36 + 606 * $this.seitenMass_1 + (platzB - 1116 * $this.bm_1) / 2;
    $this.by0__1 = 24.0 + 100.0 + (platzH - 700 * $this.bm_1) / 2;
  }
  function merke($this, name, x, y) {
    var tmp0 = $this.leistenOrte_1;
    // Inline function 'kotlin.collections.set' call
    var value = $this.teilAn_1 ? new Pair($this.teilX_1 + (x - $this.teilQx_1) * $this.teilMass_1, $this.teilY_1 + (y - $this.teilQy_1) * $this.teilMass_1) : new Pair(x, y);
    tmp0.put_4fpzoq_k$(name, value);
  }
  function ox($this) {
    return ($this.host_1.get_breite_bkmc8e_k$() - 1600 * faktor($this)) / 2;
  }
  function oy($this) {
    return 0.0;
  }
  function blattImFenster($this) {
    var f = faktor($this);
    // Inline function 'kotlin.math.ceil' call
    var x = ox($this) + $this.bx0__1 * f;
    var tmp$ret$0 = Math.ceil(x);
    var l = numberToInt(tmp$ret$0);
    // Inline function 'kotlin.math.ceil' call
    var x_0 = oy($this) + $this.by0__1 * f;
    var tmp$ret$1 = Math.ceil(x_0);
    var o = numberToInt(tmp$ret$1);
    // Inline function 'kotlin.math.floor' call
    var x_1 = ox($this) + ($this.bx0__1 + 1116 * $this.bm_1) * f;
    var tmp$ret$2 = Math.floor(x_1);
    var r = numberToInt(tmp$ret$2);
    // Inline function 'kotlin.math.floor' call
    var x_2 = oy($this) + ($this.by0__1 + 700 * $this.bm_1) * f;
    var tmp$ret$3 = Math.floor(x_2);
    var u = numberToInt(tmp$ret$3);
    return new Rectangle(l, o, r - l | 0, u - o | 0);
  }
  function neuMalen($this, r) {
    var blatt = blattImFenster($this);
    if (r == null) {
      $this.host_1.neuZeichnen_wdfkda_k$(blatt.x_1, blatt.y_1, blatt.width_1, blatt.height_1);
      return Unit_instance;
    }
    var f = faktor($this);
    // Inline function 'kotlin.math.floor' call
    var x = ox($this) + ($this.bx0__1 + r.x_1 * $this.bm_1) * f;
    var tmp$ret$0 = Math.floor(x);
    var tmp = numberToInt(tmp$ret$0) - 2 | 0;
    // Inline function 'kotlin.math.floor' call
    var x_0 = oy($this) + ($this.by0__1 + r.y_1 * $this.bm_1) * f;
    var tmp$ret$1 = Math.floor(x_0);
    var tmp_0 = numberToInt(tmp$ret$1) - 2 | 0;
    // Inline function 'kotlin.math.ceil' call
    var x_1 = r.width_1 * $this.bm_1 * f;
    var tmp$ret$2 = Math.ceil(x_1);
    var tmp_1 = numberToInt(tmp$ret$2) + 5 | 0;
    // Inline function 'kotlin.math.ceil' call
    var x_2 = r.height_1 * $this.bm_1 * f;
    var tmp$ret$3 = Math.ceil(x_2);
    var teil = (new Rectangle(tmp, tmp_0, tmp_1, numberToInt(tmp$ret$3) + 5 | 0)).intersection_u9tx3o_k$(blatt);
    if (!teil.get_isEmpty_zauvru_k$()) {
      $this.host_1.neuZeichnen_wdfkda_k$(teil.x_1, teil.y_1, teil.width_1, teil.height_1);
    }
  }
  function neuMalen$default($this, r, $super) {
    r = r === VOID ? null : r;
    return neuMalen($this, r);
  }
  function neuMalen_0($this, bereiche) {
    var _iterator__ex2g4s = bereiche.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var b = _iterator__ex2g4s.next_20eer_k$();
      neuMalen($this, b);
    }
  }
  function treffer($this, liste, x, y) {
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.lastOrNull' call
      var iterator = liste.listIterator_70e65o_k$(liste.get_size_woubt6_k$());
      while (iterator.hasPrevious_qh0629_k$()) {
        var element = iterator.previous_l2dfd5_k$();
        // Inline function 'MalApp.treffer.<anonymous>' call
        if (element.form_1.contains_ow57vj_k$(x, y)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  }
  function imBlatt($this, x, y) {
    return x >= $this.bx0__1 && x < $this.bx0__1 + 1116 * $this.bm_1 && y >= $this.by0__1 && y < $this.by0__1 + 700 * $this.bm_1;
  }
  function druecke($this, k) {
    var vorher = Klang_getInstance().zaehler_1;
    k.aktion_1();
    if (Klang_getInstance().zaehler_1 === vorher) {
      Klang_getInstance().plop_fm1lvx_k$();
    }
  }
  function nachDemMalen($this) {
    $this.striche_1 = $this.striche_1 + 1 | 0;
    if (($this.striche_1 % 14 | 0) === 0) {
      $this.sag$default_1sotp3_k$('Toll!', get_LOB().get_c1px32_k$(Default_getInstance().nextInt_kn2qxo_k$(get_LOB().get_size_woubt6_k$())));
    }
  }
  function ringRadius($this) {
    var d = get_DICKEN().get_c1px32_k$($this.dicke_1);
    switch ($this.werkzeug_1) {
      case 1:
        return d * 1.1;
      case 2:
        return d * 0.8;
      case 3:
        return d * 0.75;
      case 4:
        return d * 2.2 + 12;
      case 5:
        return d * 0.7;
      case 8:
        return d * 1.2;
      case 10:
        return d * 0.9 + 7;
      default:
        return d / 2;
    }
  }
  function handDruck($this, bx, by) {
    var gewaehlt = $this.bild_1.figur_kz4ghp_k$($this.auswahl_1);
    if (!(gewaehlt == null)) {
      var weg = gewaehlt.ecke_gmnuwo_k$(-36.0, -36.0);
      var tmp0 = bx - weg.x_1;
      // Inline function 'kotlin.math.hypot' call
      var y = by - weg.y_1;
      if (hypot(tmp0, y) < 24) {
        $this.bild_1.entferneFigur_8vy6s2_k$(gewaehlt.id_1);
        $this.auswahl_1 = new Long(-1, -1);
        Klang_getInstance().wusch_yp0qsq_k$();
        $this.sag$default_1sotp3_k$('Weg ist es!', 'Mit Zur\xFCck kommt es wieder.');
        return Unit_instance;
      }
      var dreh = gewaehlt.ecke_gmnuwo_k$(36.0, 36.0);
      var tmp2 = bx - dreh.x_1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = by - dreh.y_1;
      if (hypot(tmp2, y_0) < 24) {
        $this.handModus_1 = 2;
        $this.gezogen_1 = false;
        $this.startWinkel_1 = gewaehlt.winkel_1;
        $this.startGroesse_1 = gewaehlt.groesse_1;
        var tmp = $this;
        var tmp4 = by - gewaehlt.y_1;
        // Inline function 'kotlin.math.atan2' call
        var x = bx - gewaehlt.x_1;
        tmp.startA_1 = Math.atan2(tmp4, x);
        var tmp_0 = $this;
        var tmp6 = bx - gewaehlt.x_1;
        // Inline function 'kotlin.math.hypot' call
        var y_1 = by - gewaehlt.y_1;
        // Inline function 'kotlin.math.max' call
        var b = hypot(tmp6, y_1);
        tmp_0.startD_1 = Math.max(1.0, b);
        return Unit_instance;
      }
    }
    var i = $this.bild_1.figurBei_o3r4ww_k$(bx, by, true);
    if (i >= 0) {
      var f = $this.bild_1.figuren_1.get_c1px32_k$(i);
      $this.auswahl_1 = f.id_1;
      $this.handModus_1 = 1;
      $this.gezogen_1 = false;
      $this.startX_1 = f.x_1;
      $this.startY_1 = f.y_1;
      $this.druckX_1 = bx;
      $this.druckY_1 = by;
    } else
      $this.auswahl_1 = new Long(-1, -1);
  }
  function handZieh($this, bx, by) {
    var tmp0_elvis_lhs = $this.bild_1.figur_kz4ghp_k$($this.auswahl_1);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var f = tmp;
    if ($this.handModus_1 === 1) {
      var tmp_0;
      if (!$this.gezogen_1) {
        var tmp0 = bx - $this.druckX_1;
        // Inline function 'kotlin.math.hypot' call
        var y = by - $this.druckY_1;
        tmp_0 = hypot(tmp0, y) < 5;
      } else {
        tmp_0 = false;
      }
      if (tmp_0)
        return Unit_instance;
      if (!$this.gezogen_1) {
        $this.bild_1.vorAenderung_jyv7z6_k$();
        $this.bild_1.nachVorn_jg749l_k$(f.id_1);
        $this.gezogen_1 = true;
      }
      $this.bild_1.setzeFigur_kjo1ey_k$(f.mit$default_caa7ga_k$(coerceIn_1($this.startX_1 + bx - $this.druckX_1, 0.0, 1116), coerceIn_1($this.startY_1 + by - $this.druckY_1, 0.0, 700)));
    } else {
      if (!$this.gezogen_1) {
        $this.bild_1.vorAenderung_jyv7z6_k$();
        $this.gezogen_1 = true;
      }
      var tmp2 = by - f.y_1;
      // Inline function 'kotlin.math.atan2' call
      var x = bx - f.x_1;
      var a = Math.atan2(tmp2, x);
      var tmp4 = bx - f.x_1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = by - f.y_1;
      var d = hypot(tmp4, y_0);
      var tmp1_winkel = $this.startWinkel_1 + a - $this.startA_1;
      var tmp2_groesse = coerceIn_1($this.startGroesse_1 * d / $this.startD_1, 50.0, 900.0);
      $this.bild_1.setzeFigur_kjo1ey_k$(f.mit$default_caa7ga_k$(VOID, VOID, tmp2_groesse, tmp1_winkel));
    }
    neuMalen$default($this);
  }
  function figurMeldetSich($this, f) {
    var tmp0 = $this.wackelt_1;
    var tmp1 = f.id_1;
    // Inline function 'kotlin.collections.set' call
    var value = jetztMs();
    tmp0.put_4fpzoq_k$(tmp1, value);
    switch (f.art_1) {
      case 2:
        Klang_getInstance().tier_morhwm_k$(f.nr_1);
        $this.sag_7pp3ev_k$(get_TIERE().get_c1px32_k$(f.nr_1).name_1, get_TIERE().get_c1px32_k$(f.nr_1).spruch_1, get_AKZENT(), new Long(650, 0));
        break;
      case 3:
        Klang_getInstance().glitzer_dmx3i1_k$();
        $this.sag$default_1sotp3_k$(get_STICKER().get_c1px32_k$(f.nr_1).name_1, get_STICKER().get_c1px32_k$(f.nr_1).spruch_1);
        break;
      default:
        $this.sag$default_1sotp3_k$(get_FORMEN().get_c1px32_k$(f.nr_1).name_1, get_FORMEN().get_c1px32_k$(f.nr_1).spruch_1);
        break;
    }
  }
  function regung($this, f) {
    if (!$this.bewegungAn_1)
      return null;
    var zu = $this.augenZu_1.contains_aljjnj_k$(f.id_1);
    var start = $this.wackelt_1.get_wei43m_k$(f.id_1);
    if (!(start == null)) {
      // Inline function 'kotlin.Long.div' call
      var t = jetztMs().minus_eruey4_k$(start).toDouble_ygsx0s_k$() / 900.0;
      if (t < 1) {
        // Inline function 'kotlin.math.sin' call
        var x = t * 4 * 3.141592653589793;
        var tmp = Math.sin(x) * 0.16 * (1 - t);
        // Inline function 'kotlin.math.sin' call
        var x_0 = t * 3.141592653589793;
        var tmp$ret$2 = Math.sin(x_0);
        return new Regung(tmp, 1 + 0.1 * tmp$ret$2, zu);
      }
    }
    return zu ? new Regung(0.0, 1.0, true) : null;
  }
  function lebenTick($this) {
    if (!$this.bewegungAn_1)
      return Unit_instance;
    var jetzt = jetztMs();
    var _iterator__ex2g4s = $this.bild_1.figuren_1.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var f = _iterator__ex2g4s.next_20eer_k$();
      var neu = false;
      var start = $this.wackelt_1.get_wei43m_k$(f.id_1);
      if (!(start == null)) {
        neu = true;
        if (jetzt.minus_eruey4_k$(start).compareTo_222nlo_k$(new Long(950, 0)) > 0) {
          $this.wackelt_1.remove_gppy8k_k$(f.id_1);
        }
      }
      if (f.art_1 === 2) {
        var tmp0 = $this.blinzelAb_1;
        // Inline function 'kotlin.collections.getOrPut' call
        var key = f.id_1;
        var value = tmp0.get_wei43m_k$(key);
        var tmp;
        if (value == null) {
          // Inline function 'MalApp.lebenTick.<anonymous>' call
          // Inline function 'kotlin.Long.plus' call
          var answer = jetzt.plus_gdf42y_k$(toLong(1500)).plus_gdf42y_k$(Default_getInstance().nextLong_6yjhyj_k$(new Long(4500, 0)));
          tmp0.put_4fpzoq_k$(key, answer);
          tmp = answer;
        } else {
          tmp = value;
        }
        var ab = tmp;
        var tmp_0;
        if (jetzt.compareTo_222nlo_k$(ab) >= 0) {
          // Inline function 'kotlin.Long.plus' call
          var tmp$ret$3 = ab.plus_gdf42y_k$(toLong(170));
          tmp_0 = jetzt.compareTo_222nlo_k$(tmp$ret$3) < 0;
        } else {
          tmp_0 = false;
        }
        var zu = tmp_0;
        // Inline function 'kotlin.Long.plus' call
        var tmp$ret$4 = ab.plus_gdf42y_k$(toLong(170));
        if (jetzt.compareTo_222nlo_k$(tmp$ret$4) >= 0) {
          var tmp8 = $this.blinzelAb_1;
          var tmp9 = f.id_1;
          // Inline function 'kotlin.Long.plus' call
          // Inline function 'kotlin.collections.set' call
          var value_0 = jetzt.plus_gdf42y_k$(toLong(2000)).plus_gdf42y_k$(Default_getInstance().nextLong_6yjhyj_k$(new Long(4500, 0)));
          tmp8.put_4fpzoq_k$(tmp9, value_0);
        }
        if (!(zu === $this.augenZu_1.contains_aljjnj_k$(f.id_1))) {
          if (zu)
            $this.augenZu_1.add_utx5q5_k$(f.id_1);
          else
            $this.augenZu_1.remove_cedx0m_k$(f.id_1);
          neu = true;
        }
      }
      if (neu) {
        neuMalen($this, Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(f.x_1 - f.groesse_1 * 0.85, f.y_1 - f.groesse_1 * 0.85, f.groesse_1 * 1.7, f.groesse_1 * 1.7));
      }
    }
  }
  function stempelGroesse($this) {
    switch ($this.stempelArt_1) {
      case 1:
        return 130.0;
      case 2:
        return 240.0;
      default:
        return 150.0;
    }
  }
  function waehleWerkzeug($this, i) {
    var schonGewaehlt = $this.stempelArt_1 === 0 && $this.werkzeug_1 === i;
    $this.werkzeug_1 = i;
    $this.stempelArt_1 = 0;
    if (!(i === 11))
      $this.auswahl_1 = new Long(-1, -1);
    if (i === 10) {
      if (schonGewaehlt)
        $this.muster_1 = ($this.muster_1 + 1 | 0) % get_MUSTER().get_size_woubt6_k$() | 0;
      $this.sag$default_1sotp3_k$('Muster: ' + get_MUSTER().get_c1px32_k$($this.muster_1).name_1, schonGewaehlt ? get_MUSTER().get_c1px32_k$($this.muster_1).spruch_1 : 'Tipp noch mal f\xFCr ein anderes Muster.');
    } else {
      $this.sag$default_1sotp3_k$(get_WERKZEUGE().get_c1px32_k$(i).name_1, get_WERKZEUGE().get_c1px32_k$(i).spruch_1);
    }
  }
  function waehleFarbe($this, i) {
    $this.farbIndex_1 = i;
    $this.sag$default_1sotp3_k$(get_PALETTE().get_c1px32_k$(i).name_1 + '!', get_PALETTE().get_c1px32_k$(i).spruch_1, get_PALETTE().get_c1px32_k$(i).farbe_1);
  }
  function waehleDicke($this, i) {
    $this.dicke_1 = i;
    $this.sag$default_1sotp3_k$(get_DICKEN_NAMEN().get_c1px32_k$(i), 'So dick malt dein Stift jetzt.');
  }
  function schalteSpiegel($this) {
    $this.spiegel_1 = ($this.spiegel_1 + 1 | 0) % get_SPIEGEL().get_size_woubt6_k$() | 0;
    if (!($this.spiegel_1 === 0)) {
      Klang_getInstance().glitzer_dmx3i1_k$();
    }
    $this.sag$default_1sotp3_k$(get_SPIEGEL().get_c1px32_k$($this.spiegel_1).name_1, get_SPIEGEL().get_c1px32_k$($this.spiegel_1).spruch_1);
  }
  function waehleReiter($this, i) {
    $this.stickerSeite_1 = i === 3 && $this.reiter_1 === 3 ? 1 - $this.stickerSeite_1 | 0 : 0;
    $this.reiter_1 = i;
    if (i === 3 && $this.stickerSeite_1 === 1) {
      $this.sag$default_1sotp3_k$('Belohnungen', 'Diese Sticker gewinnst du beim Spielen.');
      return Unit_instance;
    }
    var s = listOf_0(['Such dir eine Form aus.', 'Welches Tier malst du an?', 'Wo soll dein Bild spielen?', 'Kleb etwas in dein Bild. Tipp noch mal f\xFCr die Belohnungen.']);
    $this.sag$default_1sotp3_k$(listOf_0(['Formen', 'Tiere', 'Welten', 'Sticker']).get_c1px32_k$(i), s.get_c1px32_k$(i));
  }
  function waehleVorlage($this, i) {
    $this.auswahl_1 = new Long(-1, -1);
    switch ($this.reiter_1) {
      case 0:
        $this.stempelArt_1 = 1;
        $this.stempelNr_1 = i;
        $this.sag$default_1sotp3_k$(get_FORMEN().get_c1px32_k$(i).name_1, get_FORMEN().get_c1px32_k$(i).spruch_1);
        break;
      case 1:
        $this.stempelArt_1 = 2;
        $this.stempelNr_1 = i;
        Klang_getInstance().tier_morhwm_k$(i);
        $this.sag_7pp3ev_k$(get_TIERE().get_c1px32_k$(i).name_1, get_TIERE().get_c1px32_k$(i).spruch_1, get_AKZENT(), new Long(650, 0));
        break;
      case 2:
        $this.bild_1.setzeWelt_bzi8nv_k$(i);
        Klang_getInstance().wusch_yp0qsq_k$();
        $this.sag$default_1sotp3_k$(get_WELTEN().get_c1px32_k$(i).name_1, get_WELTEN().get_c1px32_k$(i).spruch_1);
        break;
      case 3:
        $this.stempelArt_1 = 3;
        $this.stempelNr_1 = i;
        $this.sag$default_1sotp3_k$(get_STICKER().get_c1px32_k$(i).name_1, get_STICKER().get_c1px32_k$(i).spruch_1);
        break;
    }
  }
  function speichereDatei($this) {
    // Inline function 'kotlin.also' call
    var this_0 = $this.speichereBild$default_dg8hh6_k$($this.bild_1.flach_1m21hc_k$());
    // Inline function 'MalApp.speichereDatei.<anonymous>' call
    if (this_0)
      $this.bild_1.geaendert_1 = false;
    return this_0;
  }
  function oeffneGalerie($this) {
    $this.galerie_1 = Speicher_getInstance().bilder_myzlsk_k$();
    $this.seite_1 = 0;
    $this.overlay_1 = 1;
    $this.sag$default_1sotp3_k$('Meine Bilder', $this.galerie_1.isEmpty_y1axqb_k$() ? 'Hier ist noch nichts. Mal doch ein Bild!' : 'Tipp auf ein Bild, um weiterzumalen.');
  }
  function ladeBild($this, eintrag) {
    var tmp = Speicher_getInstance();
    tmp.lade_vum060_k$(eintrag, MalApp$ladeBild$lambda($this));
  }
  function neueVorschau($this) {
    var tmp0_elvis_lhs = $this.druckBild_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var b = tmp;
    $this.bon_1 = bonBild(b, $this.druckGross_1);
    $this.bonAnsicht_1 = bonVorschau(ensureNotNull($this.bon_1));
  }
  function druckeBon($this) {
    var tmp0_elvis_lhs = $this.bon_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var daten = bonDaten(tmp);
    if ($this.druckLaeuft_1)
      return Unit_instance;
    $this.druckLaeuft_1 = true;
    $this.druckFehler_1 = false;
    $this.druckStand_1 = 'Verbinde mit dem Drucker \u2026';
    var tmp_0 = Plattform_getInstance();
    tmp_0.druckeBon_170s0y_k$(daten, MalApp$druckeBon$lambda($this));
  }
  function schalteSprechen($this) {
    var an = !($this.sprechen_1 || $this.geraeusche_1);
    setzeSprechen($this, an);
    setzeGeraeusche($this, an);
    if (an) {
      $this.sag$default_1sotp3_k$('Ich bin wieder da!', 'Jetzt kannst du mich h\xF6ren.');
    } else {
      $this.blaseTitel_1 = 'Psst!';
      $this.blaseText_1 = 'Ich bin jetzt ganz leise.';
      $this.blaseFarbe_1 = get_AKZENT();
    }
  }
  function setzeSprechen($this, an) {
    $this.sprechen_1 = an;
    Speicher_getInstance().setzeWert_a750fh_k$('sprechen', an ? 'an' : 'aus');
    if (!an) {
      Sprecher_instance.sag$default_yiyv0b_k$('');
    }
  }
  function setzeGeraeusche($this, an) {
    $this.geraeusche_1 = an;
    Klang_getInstance().an_1 = an;
    Speicher_getInstance().setzeWert_a750fh_k$('geraeusche', an ? 'an' : 'aus');
  }
  function oeffneEltern($this) {
    $this.frageA_1 = Default_getInstance().nextInt_ak696k_k$(6, 10);
    $this.frageB_1 = Default_getInstance().nextInt_ak696k_k$(6, 10);
    var richtig = $this.frageA_1 + $this.frageB_1 | 0;
    $this.antworten_1 = shuffled(listOf_0([richtig, richtig - 2 | 0, richtig + 3 | 0]));
    $this.overlay_1 = 3;
  }
  function malaufgabe($this) {
    return $this.sag$default_1sotp3_k$('Eine Idee!', get_AUFGABEN().get_c1px32_k$(Default_getInstance().nextInt_kn2qxo_k$(get_AUFGABEN().get_size_woubt6_k$())));
  }
  function rund($this, cx, cy, r) {
    return Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(cx - r, cy - r, r * 2, r * 2);
  }
  function leistenKnopf($this, g, x, nr, name, grund, aktion) {
    var b = textBreite(g, name, 16) + 62.0;
    kasten(g, x, 19.0, b, 50, 25, c(1774656, 40));
    kasten(g, x, 16.0, b, 50, 25, grund);
    leistenBild(g, nr, x + 26, 41.0, c(4865932));
    text(g, name, x + 48, 47, 16, c(3813240));
    $this.knopf_azykd7_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(x, 14.0, b, 54.0, 50.0, 50.0), aktion);
    var tmp0 = $this.leistenOrte_1;
    // Inline function 'kotlin.collections.set' call
    var value = new Pair(x + b / 2, 41.0);
    tmp0.put_4fpzoq_k$(name, value);
    return b;
  }
  function leistenKnopf$default($this, g, x, nr, name, grund, aktion, $super) {
    grund = grund === VOID ? get_WEISS() : grund;
    return leistenKnopf($this, g, x, nr, name, grund, aktion);
  }
  function obereLeiste($this, g) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.obereLeiste.<anonymous>' call
    g.paint_1 = new GradientPaint(0.0, 0.0, c(7097842), 1600, 0.0, c(1619673));
    g.fill_miyyos_k$(Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(-4000.0, -4000.0, 8000.0 + 1600, 4084.0));
    logo(g, 40.0, 45.0);
    text(g, 'Farbenfreunde', 86, 53, 28, get_WEISS());
    $this.leistenOrte_1.clear_j9egeb_k$();
    var x = 330.0;
    if ($this.modus_1 === 0) {
      var tmp = x;
      var tmp_0 = x;
      x = tmp + (leistenKnopf$default($this, g, tmp_0, 0, 'Neu', VOID, MalApp$obereLeiste$lambda($this)) + 10);
      var tmp_1 = x;
      var tmp_2 = x;
      x = tmp_1 + (leistenKnopf$default($this, g, tmp_2, 1, 'Meine Bilder', VOID, MalApp$obereLeiste$lambda_0($this)) + 10);
      var tmp_3 = x;
      var tmp_4 = x;
      x = tmp_3 + (leistenKnopf$default($this, g, tmp_4, 2, 'Speichern', VOID, MalApp$obereLeiste$lambda_1($this)) + 10);
      var tmp_5 = x;
      var tmp_6 = x;
      x = tmp_5 + (leistenKnopf$default($this, g, tmp_6, 3, 'Zur\xFCck', VOID, MalApp$obereLeiste$lambda_2($this)) + 10);
      var tmp_7 = x;
      var tmp_8 = x;
      x = tmp_7 + (leistenKnopf$default($this, g, tmp_8, 4, 'Vor', VOID, MalApp$obereLeiste$lambda_3($this)) + 10);
      if (Plattform_getInstance().kannDrucken_1) {
        var tmp_9 = x;
        var tmp_10 = x;
        x = tmp_9 + (leistenKnopf$default($this, g, tmp_10, 5, 'Drucken', VOID, MalApp$obereLeiste$lambda_4($this)) + 10);
      }
      var tmp_11 = x;
      var tmp_12 = c(16765503);
      leistenKnopf($this, g, tmp_11, 9, 'Spiele', tmp_12, MalApp$obereLeiste$lambda_5($this));
    } else {
      var tmp_13 = x;
      var tmp_14 = x;
      var tmp_15 = c(16765503);
      x = tmp_13 + (leistenKnopf($this, g, tmp_14, 10, 'Malen', tmp_15, MalApp$obereLeiste$lambda_6($this)) + 26);
      text(g, 'Spielewiese', x, 52, 26, get_WEISS());
    }
    var eltern = textBreite(g, 'Eltern', 16) + 62.0;
    var tmp_16 = 1584 - eltern;
    var tmp_17 = c(15591423);
    leistenKnopf($this, g, tmp_16, 7, 'Eltern', tmp_17, MalApp$obereLeiste$lambda_7($this));
    if (!($this.updateNeu_1 == null)) {
      kreis(g, 1570, 22, 9, c(16734815), get_WEISS(), 2.5);
    }
    var laut = $this.sprechen_1 || $this.geraeusche_1;
    var name = laut ? 'Ton: an' : 'Ton: aus';
    var breite = textBreite(g, name, 16) + 62.0;
    var tmp_18 = 1584 - eltern - 12 - breite;
    var tmp_19 = laut ? 6 : 8;
    var tmp_20 = laut ? c(16774072) : c(15000044);
    return leistenKnopf($this, g, tmp_18, tmp_19, name, tmp_20, MalApp$obereLeiste$lambda_8($this));
  }
  function werkzeugLeiste($this, g) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.werkzeugLeiste.<anonymous>' call
    karte(g, 16, 100, 200, 840);
    text(g, 'Stifte', 116, 134, 20, get_TINTE(), true, 1);
    werkzeuge($this, g);
    linie(g, 36, 722, 196, 722, c(15721679), 3.0);
    text(g, 'Strichdicke', 116, 750, 15, get_TINTE(), true, 1);
    dicken($this, g);
    var an = !($this.spiegel_1 === 0);
    kasten(g, 30, 849, 172, 52, 26, c(1774656, 30));
    kasten(g, 30, 846, 172, 52, 26, an ? c(16774072) : c(15854816), an ? get_AKZENT() : null, 3.0);
    spiegelBild(g, $this.spiegel_1, 60.0, 872.0, c(4865932));
    text(g, listOf_0(['Spiegel: aus', 'Spiegel: an', 'Kaleidoskop']).get_c1px32_k$($this.spiegel_1), 82, 878, 15, c(3813240), true, 0, 112);
    var tmp = Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(30.0, 844.0, 172.0, 56.0, 52.0, 52.0);
    $this.knopf_azykd7_k$(tmp, MalApp$werkzeugLeiste$lambda($this));
    merke($this, 'spiegel', 116.0, 872.0);
    return Unit_instance;
  }
  function werkzeuge($this, g) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.werkzeuge.<anonymous>' call
    var _iterator__ex2g4s = get_WERKZEUG_REIHE().iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var i = _iterator__ex2g4s.next_20eer_k$();
      var _destruct__k2r9zo = werkzeugOrt(i);
      var cx = _destruct__k2r9zo.component1_7eebsc_k$();
      var cy = _destruct__k2r9zo.component2_7eebsb_k$();
      var gewaehlt = $this.stempelArt_1 === 0 && i === $this.werkzeug_1;
      if (gewaehlt) {
        kreis(g, cx, cy, 40, c(7097842, 46));
      }
      kreis(g, cx, cy, 33, get_WERKZEUG_GRUND().get_c1px32_k$(i), gewaehlt ? get_AKZENT() : null, 4.0);
      werkzeugBild(g, i, cx, cy, 1.15, $this.muster_1);
      text(g, get_WERKZEUGE().get_c1px32_k$(i).name_1, cx, cy + 51, 12, gewaehlt ? get_AKZENT() : get_TINTE(), true, 1, 90);
      var tmp = Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(cx - 46, cy - 38, 92.0, 94.0);
      $this.knopf_azykd7_k$(tmp, MalApp$werkzeuge$lambda($this, i));
      merke($this, 'w' + i, cx, cy);
    }
    return Unit_instance;
  }
  function dicken($this, g) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.dicken.<anonymous>' call
    var radien = listOf_0([5.0, 9.0, 14.0, 19.0]);
    var inductionVariable = 0;
    var last = radien.get_size_woubt6_k$() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _destruct__k2r9zo = dickeOrt(i);
        var cx = _destruct__k2r9zo.component1_7eebsc_k$();
        var cy = _destruct__k2r9zo.component2_7eebsb_k$();
        if (i === $this.dicke_1) {
          kreis(g, cx, cy, radien.get_c1px32_k$(i) + 8, null, get_AKZENT(), 3.0);
        }
        kreis(g, cx, cy, radien.get_c1px32_k$(i), $this.get_aktuelleFarbe_w4s9y_k$().get_rgb_18ix0c_k$() === get_WEISS().get_rgb_18ix0c_k$() ? c(14540253) : $this.get_aktuelleFarbe_w4s9y_k$());
        // Inline function 'kotlin.math.max' call
        var b = radien.get_c1px32_k$(i) + 8;
        var tmp$ret$0 = Math.max(19.0, b);
        var tmp = rund($this, cx, cy, tmp$ret$0);
        $this.knopf_azykd7_k$(tmp, MalApp$dicken$lambda($this, i));
        merke($this, 'd' + i, cx, cy);
      }
       while (inductionVariable <= last);
    return Unit_instance;
  }
  function weltBild($this, i) {
    var tmp0_safe_receiver = $this.weltDaumen_1[i];
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var b = new BufferedImage(252, 158, 1);
    var g = b.createGraphics_gx8crr_k$();
    schoen(g);
    g.scale_sr20cm_k$(252.0 / 1116, 158.0 / 700);
    welt(g, i);
    g.dispose_3nnxhr_k$();
    $this.weltDaumen_1[i] = b;
    return b;
  }
  function vorlagen($this, g) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.vorlagen.<anonymous>' call
    karte(g, 1364, 100, 220, 700);
    var namen = listOf_0(['Formen', 'Tiere', 'Welten', 'Sticker']);
    var grund = listOf_0([c(16769246), c(16771512), c(14677464), c(16769263)]);
    var inductionVariable = 0;
    var last = namen.get_size_woubt6_k$() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var cx = reiterOrt(i).first_1;
        var gewaehlt = i === $this.reiter_1;
        if (gewaehlt) {
          kasten(g, cx - 26, 108, 52, 82, 14, c(7097842, 34));
        }
        kreis(g, cx, 136, 20, grund.get_c1px32_k$(i), gewaehlt ? get_AKZENT() : null, 3.0);
        // Inline function 'lokal' call
        var alt = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(136));
        if (!(0.0 === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(0.0));
        }
        if (!(1.0 === 1.0)) {
          g.scale_sr20cm_k$(1.0, 1.0);
        }
        // Inline function 'MalApp.vorlagen.<anonymous>.<anonymous>' call
        switch (i) {
          case 0:
            form(g, pfad([-11, 9, -3, -9, 5, 9]), c(16740419), get_TINTE(), 1.6);
            kreis(g, 6, 3, 6.5, c(4367861), get_TINTE(), 1.6);
            break;
          case 1:
            oval(g, 0, 5, 7.5, 6, get_TINTE());
            kreis(g, -9, -3, 3.2, get_TINTE());
            kreis(g, -3.2, -9, 3.2, get_TINTE());
            kreis(g, 3.2, -9, 3.2, get_TINTE());
            kreis(g, 9, -3, 3.2, get_TINTE());
            break;
          case 2:
            form(g, pfad([-13, 9, -4, -6, 3, 3, 6, -1, 13, 9]), c(6732650), get_TINTE(), 1.6);
            kreis(g, 8, -8, 3.6, c(16761095), get_TINTE(), 1.2);
            break;
          case 3:
            form(g, stern(0.0, 0.0, 12.0, 5.2), c(16761095), get_TINTE(), 1.6);
            break;
        }
        g.set_transform_jqh5mt_k$(alt);
        text(g, namen.get_c1px32_k$(i), cx, i === 3 && gewaehlt ? 176 : 180, 12, gewaehlt ? get_AKZENT() : get_TINTE(), true, 1, 52);
        if (i === 3 && gewaehlt) {
          var inductionVariable_0 = 0;
          if (inductionVariable_0 <= 1)
            do {
              var seite = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              kreis(g, cx - 5 + imul(seite, 10), 184.5, 2.6, seite === $this.stickerSeite_1 ? get_AKZENT() : c(13222632));
            }
             while (inductionVariable_0 <= 1);
        }
        var tmp = Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(cx - 27, 106.0, 54.0, 86.0);
        $this.knopf_azykd7_k$(tmp, MalApp$vorlagen$lambda($this, i));
        merke($this, 'r' + i, cx, 136.0);
      }
       while (inductionVariable <= last);
    var liste = listOf_0([get_FORMEN(), get_TIERE(), get_WELTEN(), get_STICKER()]).get_c1px32_k$($this.reiter_1);
    var versatz = $this.reiter_1 === 3 ? imul($this.stickerSeite_1, 8) : 0;
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < 8)
      do {
        var platz = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var i_0 = platz + versatz | 0;
        var frei = !($this.reiter_1 === 3) || $this.wiese_1.freigeschaltet_rotoq_k$(i_0);
        var _destruct__k2r9zo = vorlageOrt(platz);
        var mx = _destruct__k2r9zo.component1_7eebsc_k$();
        var my = _destruct__k2r9zo.component2_7eebsb_k$();
        var kx = mx - 48;
        var ky = my - 60;
        var gewaehlt_0;
        switch ($this.reiter_1) {
          case 0:
            gewaehlt_0 = ($this.stempelArt_1 === 1 && $this.stempelNr_1 === i_0);
            break;
          case 1:
            gewaehlt_0 = ($this.stempelArt_1 === 2 && $this.stempelNr_1 === i_0);
            break;
          case 2:
            gewaehlt_0 = $this.bild_1.welt_1 === i_0;
            break;
          default:
            gewaehlt_0 = ($this.stempelArt_1 === 3 && $this.stempelNr_1 === i_0);
            break;
        }
        kasten(g, kx, ky, 96, 136, 16, gewaehlt_0 ? c(15723263) : c(16775662), gewaehlt_0 ? get_AKZENT() : c(15786696), gewaehlt_0 ? 4.0 : 2.0);
        switch ($this.reiter_1) {
          case 0:
            var t = Companion_instance_14.getTranslateInstance_5kljnx_k$(kx + 48, ky + 56);
            t.scale_sr20cm_k$(32.0, 32.0);
            form(g, t.createTransformedShape_yts5ur_k$(formUmriss(i_0)), $this.get_aktuelleFarbe_w4s9y_k$(), get_TINTE(), 2.4);
            break;
          case 1:
            tier(g, i_0, kx + 48, ky + 56, 1.05);
            break;
          case 2:
            var alt_0 = g.get_clip_wok5uh_k$();
            g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(kx + 8, ky + 26, 80.0, 60.0, 16.0, 16.0));
            g.drawImage_623t7i_k$(weltBild($this, i_0), numberToInt(kx + 4), numberToInt(ky + 24), 88, 64, null);
            g.set_clip_sfio55_k$(alt_0);
            kasten(g, kx + 8, ky + 26, 80, 60, 8, null, get_TINTE(), 2.0);
            break;
          case 3:
            if (frei) {
              sticker(g, i_0, kx + 48, ky + 56, 1.15);
            } else {
              var vorher = g.composite_1;
              g.composite_1 = Companion_getInstance_11().SrcOver_1.derive_mv4q29_k$(0.22);
              sticker(g, i_0, kx + 48, ky + 50, 1.05);
              g.composite_1 = vorher;
              form(g, stern(kx + 34.0, ky + 100.0, 11.0, 4.8), c(16761095), get_TINTE(), 1.6);
              text(g, get_BELOHNUNG_AB().get_c1px32_k$(i_0 - 8 | 0).toString(), kx + 50, ky + 107, 18, get_TINTE());
            }

            break;
        }
        if (frei) {
          text(g, liste.get_c1px32_k$(i_0).name_1, kx + 48, ky + 122, 13, get_TINTE(), true, 1, 86);
        }
        merke($this, 'v' + platz, mx, my);
        var tmp_0 = Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(kx, ky, 96.0, 136.0, 32.0, 32.0);
        $this.knopf_azykd7_k$(tmp_0, MalApp$vorlagen$lambda_0(frei, $this, i_0));
      }
       while (inductionVariable_1 < 8);
    return Unit_instance;
  }
  function farbpalette($this, g) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.farbpalette.<anonymous>' call
    karte(g, 232, 816, 768, 124);
    farben($this, g);
    return Unit_instance;
  }
  function farbPunkt($this, i) {
    return !$this.breit_1 ? new Pair(farbOrt(i).first_1, 878.0) : new Pair(38.0 + imul(i % 2 | 0, 72), 36.0 + (i / 2 | 0) * (424.0 / (((get_PALETTE().get_size_woubt6_k$() + 2 | 0) / 2 | 0) - 1 | 0)));
  }
  function farben($this, g) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.farben.<anonymous>' call
    var iterator = get_PALETTE().iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var i = index;
      index = index + 1 | 0;
      var f = iterator.next_20eer_k$();
      var _destruct__k2r9zo = farbPunkt($this, i);
      var cx = _destruct__k2r9zo.component1_7eebsc_k$();
      var cy = _destruct__k2r9zo.component2_7eebsb_k$();
      if (i === $this.farbIndex_1) {
        kreis(g, cx, cy, 35, get_WEISS(), get_AKZENT(), 4.0);
        kreis(g, cx, cy, 27, f.farbe_1);
      } else {
        kreis(g, cx, cy, 23, f.farbe_1, c(0, 30), 2.0);
      }
      var tmp = rund($this, cx, cy, $this.breit_1 ? 35.0 : 30.0);
      $this.knopf_azykd7_k$(tmp, MalApp$farben$lambda($this, i));
      merke($this, 'f' + i, cx, cy);
    }
    var _destruct__k2r9zo_0 = farbPunkt($this, get_PALETTE().get_size_woubt6_k$());
    var mx = _destruct__k2r9zo_0.component1_7eebsc_k$();
    var my = _destruct__k2r9zo_0.component2_7eebsb_k$();
    var eigene = $this.farbIndex_1 === get_PALETTE().get_size_woubt6_k$();
    if (eigene) {
      kreis(g, mx, my, 35, get_WEISS(), get_AKZENT(), 4.0);
    }
    var r = eigene ? 27.0 : 23.0;
    var iterator_0 = get_REGENBOGEN().iterator_jk1svi_k$();
    var index_0 = 0;
    while (iterator_0.hasNext_bitz1p_k$()) {
      var i_0 = index_0;
      index_0 = index_0 + 1 | 0;
      var farbe = iterator_0.next_20eer_k$();
      g.paint_1 = farbe;
      g.fill_miyyos_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(mx - r, my - r, r * 2, r * 2, 90.0 - imul(i_0, 60), -60.0, 2));
    }
    if (eigene) {
      kreis(g, mx, my, 15, $this.eigeneFarbe_1, get_WEISS(), 3.0);
    } else {
      kreis(g, mx, my, 11, get_WEISS());
      linie(g, mx - 5, my, mx + 5, my, get_TINTE(), 3.0);
      linie(g, mx, my - 5, mx, my + 5, get_TINTE(), 3.0);
    }
    var tmp_0 = rund($this, mx, my, $this.breit_1 ? 35.0 : 30.0);
    $this.knopf_azykd7_k$(tmp_0, MalApp$farben$lambda_0($this));
    merke($this, 'f' + get_PALETTE().get_size_woubt6_k$(), mx, my);
    return Unit_instance;
  }
  function maleBreit($this, g) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.maleBreit.<anonymous>' call
    $this.leistenOrte_1.clear_j9egeb_k$();
    var q = $this.seitenMass_1;
    var blattB = 1116 * $this.bm_1;
    var oben = 12 + 468 * (1 - q);
    karte(g, $this.randL_1 + 12, oben, 327 * q, 936 * q);
    var tmp2 = $this.randL_1 + 12;
    // Inline function 'MalApp.teil' call
    var mass = 1.636 * q;
    var alt = g.get_transform_px941v_k$();
    g.translate_cys4vy_k$(tmp2, oben);
    g.scale_sr20cm_k$(mass, mass);
    g.translate_cys4vy_k$(-16.0, -138.0);
    $this.teilAn_1 = true;
    $this.teilX_1 = tmp2;
    $this.teilY_1 = oben;
    $this.teilMass_1 = mass;
    $this.teilQx_1 = 16.0;
    $this.teilQy_1 = 138.0;
    // Inline function 'MalApp.maleBreit.<anonymous>.<anonymous>' call
    werkzeuge($this, g);
    $this.teilAn_1 = false;
    g.set_transform_jqh5mt_k$(alt);
    var fx = $this.randL_1 + 24 + 327 * q;
    karte(g, fx, oben, 279 * q, 936 * q);
    // Inline function 'MalApp.teil' call
    var mass_0 = 1.887 * q;
    var alt_0 = g.get_transform_px941v_k$();
    g.translate_cys4vy_k$(fx, oben);
    g.scale_sr20cm_k$(mass_0, mass_0);
    g.translate_cys4vy_k$(-0.0, -0.0);
    $this.teilAn_1 = true;
    $this.teilX_1 = fx;
    $this.teilY_1 = oben;
    $this.teilMass_1 = mass_0;
    $this.teilQx_1 = 0.0;
    $this.teilQy_1 = 0.0;
    // Inline function 'MalApp.maleBreit.<anonymous>.<anonymous>' call
    farben($this, g);
    $this.teilAn_1 = false;
    g.set_transform_jqh5mt_k$(alt_0);
    var tmp16 = $this.randR_1 - 12 - 294 * q;
    // Inline function 'MalApp.teil' call
    var mass_1 = 1.337 * q;
    var alt_1 = g.get_transform_px941v_k$();
    g.translate_cys4vy_k$(tmp16, oben);
    g.scale_sr20cm_k$(mass_1, mass_1);
    g.translate_cys4vy_k$(-1364.0, -100.0);
    $this.teilAn_1 = true;
    $this.teilX_1 = tmp16;
    $this.teilY_1 = oben;
    $this.teilMass_1 = mass_1;
    $this.teilQx_1 = 1364.0;
    $this.teilQy_1 = 100.0;
    // Inline function 'MalApp.maleBreit.<anonymous>.<anonymous>' call
    vorlagen($this, g);
    $this.teilAn_1 = false;
    g.set_transform_jqh5mt_k$(alt_1);
    malfreundBreit($this, g, $this.bx0__1, 12.0, blattB);
    leisteBreit($this, g, $this.bx0__1, 960 - 12.0 - 100.0, blattB);
    karte(g, $this.bx0__1, $this.by0__1, blattB, 700 * $this.bm_1, 26);
    return Unit_instance;
  }
  function rundKnopf($this, g, cx, cy, r, nr, name, grund, aktion) {
    kreis(g, cx, cy + 3, r, c(1774656, 40));
    kreis(g, cx, cy, r, grund, c(15129800), 2.0);
    // Inline function 'lokal' call
    var massstab = r / 21.0;
    var alt = g.get_transform_px941v_k$();
    g.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
    if (!(0.0 === 0.0)) {
      g.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(massstab === 1.0)) {
      g.scale_sr20cm_k$(massstab, massstab);
    }
    // Inline function 'MalApp.rundKnopf.<anonymous>' call
    leistenBild(g, nr, 0.0, 0.0, c(4865932));
    g.set_transform_jqh5mt_k$(alt);
    $this.knopf_azykd7_k$(rund($this, cx, cy, r + 4), aktion);
    merke($this, name, cx, cy);
  }
  function malfreundBreit($this, g, x, y, b) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.malfreundBreit.<anonymous>' call
    karte(g, x, y, b, 100.0, 22, c(16773577));
    var rest = $this.kleksBis_1.minus_eruey4_k$(jetztMs());
    var spricht = $this.bewegungAn_1 && rest.compareTo_222nlo_k$(new Long(0, 0)) > 0;
    var tmp;
    if (spricht) {
      // Inline function 'kotlin.Long.div' call
      // Inline function 'kotlin.math.sin' call
      var x_0 = rest.toDouble_ygsx0s_k$() / 110.0;
      // Inline function 'kotlin.math.abs' call
      var x_1 = Math.sin(x_0);
      tmp = -4 * Math.abs(x_1);
    } else {
      tmp = 0.0;
    }
    var huepf = tmp;
    var tmp_0 = x + 58;
    var tmp_1 = y + 52 + huepf;
    var tmp_2;
    if (spricht) {
      // Inline function 'kotlin.Long.div' call
      // Inline function 'kotlin.Long.rem' call
      tmp_2 = rest.div_c9tht9_k$(toLong(160)).rem_1bnzvu_k$(toLong(2)).equals(new Long(0, 0));
    } else {
      tmp_2 = false;
    }
    kleks(g, tmp_0, tmp_1, tmp_2, 0.78);
    var tmp_3 = rund($this, x + 58, y + 50.0, 50.0);
    $this.knopf_azykd7_k$(tmp_3, MalApp$malfreundBreit$lambda($this));
    sprechblase(g, x + 124, y + 12, b - 138, 76, pfad([x + 128, y + 36, x + 104, y + 50, x + 128, y + 64]));
    var titelFarbe = $this.blaseFarbe_1.get_rgb_18ix0c_k$() === get_WEISS().get_rgb_18ix0c_k$() ? get_TINTE() : $this.blaseFarbe_1;
    var platz = numberToInt(b - 190);
    var titelB = textBreite(g, $this.blaseTitel_1, 30);
    var tmp_4;
    if (((titelB + 18 | 0) + textBreite(g, $this.blaseText_1, 24, false) | 0) <= platz) {
      text(g, $this.blaseTitel_1, x + 150, y + 61, 30, titelFarbe, true, 0, platz);
      tmp_4 = text(g, $this.blaseText_1, x + 150 + titelB + 18, y + 60, 24, get_TINTE(), false, 0, platz);
    } else {
      text(g, $this.blaseTitel_1, x + 150, y + 45, 25, titelFarbe, true, 0, platz);
      tmp_4 = text(g, $this.blaseText_1, x + 150, y + 73, 22, get_TINTE(), false, 0, platz);
    }
    return tmp_4;
  }
  function leisteBreit($this, g, x, y, b) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.leisteBreit.<anonymous>' call
    karte(g, x, y, b, 100.0);
    var m = b / (Plattform_getInstance().kannDrucken_1 ? 1196.0 : 1166.0);
    var cy = y + 100.0 / 2;
    var tmp2 = x + 16 * m;
    var tmp3 = cy - 27 * 1.45 * m;
    // Inline function 'MalApp.teil' call
    var mass = 1.45 * m;
    var alt = g.get_transform_px941v_k$();
    g.translate_cys4vy_k$(tmp2, tmp3);
    g.scale_sr20cm_k$(mass, mass);
    g.translate_cys4vy_k$(-31.0, -767.0);
    $this.teilAn_1 = true;
    $this.teilX_1 = tmp2;
    $this.teilY_1 = tmp3;
    $this.teilMass_1 = mass;
    $this.teilQx_1 = 31.0;
    $this.teilQy_1 = 767.0;
    // Inline function 'MalApp.leisteBreit.<anonymous>.<anonymous>' call
    dicken($this, g);
    $this.teilAn_1 = false;
    g.set_transform_jqh5mt_k$(alt);
    var cx = x + 339 * m;
    var an = !($this.spiegel_1 === 0);
    kreis(g, cx, cy + 3, 42 * m, c(1774656, 40));
    kreis(g, cx, cy, 42 * m, an ? c(16774072) : c(15854816), an ? get_AKZENT() : c(15129800), an ? 4.0 : 2.0);
    var tmp1 = cx;
    // Inline function 'lokal' call
    var massstab = 1.7 * m;
    var alt_0 = g.get_transform_px941v_k$();
    g.translate_cys4vy_k$(numberToDouble(tmp1), numberToDouble(cy));
    if (!(0.0 === 0.0)) {
      g.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(massstab === 1.0)) {
      g.scale_sr20cm_k$(massstab, massstab);
    }
    // Inline function 'MalApp.leisteBreit.<anonymous>.<anonymous>' call
    spiegelBild(g, $this.spiegel_1, 0.0, 0.0, c(4865932));
    g.set_transform_jqh5mt_k$(alt_0);
    var tmp = rund($this, cx, cy, 46 * m);
    $this.knopf_azykd7_k$(tmp, MalApp$leisteBreit$lambda($this));
    merke($this, 'spiegel', cx, cy);
    cx = cx + 68 * m;
    linie(g, cx, y + 20, cx, y + 100.0 - 20, c(15721679), 3.0);
    cx = cx + 62 * m;
    var r = (Plattform_getInstance().kannDrucken_1 ? 38 : 40) * m;
    var schritt = (Plattform_getInstance().kannDrucken_1 ? 84 : 91) * m;
    var tmp_0 = cx;
    var tmp_1 = get_WEISS();
    rundKnopf($this, g, tmp_0, cy, r, 3, 'Zur\xFCck', tmp_1, MalApp$leisteBreit$lambda_0($this));
    cx = cx + schritt;
    var tmp_2 = cx;
    var tmp_3 = get_WEISS();
    rundKnopf($this, g, tmp_2, cy, r, 4, 'Vor', tmp_3, MalApp$leisteBreit$lambda_1($this));
    cx = cx + schritt;
    var tmp_4 = cx;
    var tmp_5 = get_WEISS();
    rundKnopf($this, g, tmp_4, cy, r, 0, 'Neu', tmp_5, MalApp$leisteBreit$lambda_2($this));
    cx = cx + schritt;
    var tmp_6 = cx;
    var tmp_7 = get_WEISS();
    rundKnopf($this, g, tmp_6, cy, r, 2, 'Speichern', tmp_7, MalApp$leisteBreit$lambda_3($this));
    cx = cx + schritt;
    var tmp_8 = cx;
    var tmp_9 = get_WEISS();
    rundKnopf($this, g, tmp_8, cy, r, 1, 'Meine Bilder', tmp_9, MalApp$leisteBreit$lambda_4($this));
    cx = cx + schritt;
    if (Plattform_getInstance().kannDrucken_1) {
      var tmp_10 = cx;
      var tmp_11 = get_WEISS();
      rundKnopf($this, g, tmp_10, cy, r, 5, 'Drucken', tmp_11, MalApp$leisteBreit$lambda_5($this));
      cx = cx + schritt;
    }
    var tmp_12 = cx;
    var tmp_13 = c(16765503);
    rundKnopf($this, g, tmp_12, cy, r, 9, 'Spiele', tmp_13, MalApp$leisteBreit$lambda_6($this));
    cx = cx + schritt;
    var laut = $this.sprechen_1 || $this.geraeusche_1;
    var tmp_14 = cx;
    var tmp_15 = laut ? 6 : 8;
    var tmp_16 = laut ? c(16774072) : c(15000044);
    rundKnopf($this, g, tmp_14, cy, r, tmp_15, 'Ton', tmp_16, MalApp$leisteBreit$lambda_7($this));
    cx = cx + schritt;
    var tmp_17 = cx;
    var tmp_18 = c(15591423);
    rundKnopf($this, g, tmp_17, cy, r, 7, 'Eltern', tmp_18, MalApp$leisteBreit$lambda_8($this));
    if (!($this.updateNeu_1 == null)) {
      kreis(g, cx + r * 0.72, cy - r * 0.72, 10, c(16734815), get_WEISS(), 2.5);
    }
    return Unit_instance;
  }
  function randKnoepfe($this, g) {
    var frei = -$this.randL_1;
    if (frei < 150)
      return Unit_instance;
    // Inline function 'kotlin.math.min' call
    var b = frei / 2 - 22;
    var r = Math.min(62.0, b);
    var tmp = $this.randL_1 + frei / 2;
    var tmp_0 = c(16765503);
    rundKnopf($this, g, tmp, 300.0, r, 10, 'Malen', tmp_0, MalApp$randKnoepfe$lambda($this));
    if (!($this.wiese_1.aktiv_1 == null)) {
      var tmp_1 = $this.randL_1 + frei / 2;
      var tmp_2 = 300.0 + r * 2 + 40;
      var tmp_3 = get_WEISS();
      rundKnopf($this, g, tmp_1, tmp_2, r, 9, 'Spielewiese', tmp_3, MalApp$randKnoepfe$lambda_0($this));
    }
    var laut = $this.sprechen_1 || $this.geraeusche_1;
    var tmp_4 = $this.randR_1 - frei / 2;
    var tmp_5 = laut ? 6 : 8;
    var tmp_6 = laut ? c(16774072) : c(15000044);
    rundKnopf($this, g, tmp_4, 300.0, r, tmp_5, 'Ton', tmp_6, MalApp$randKnoepfe$lambda_1($this));
    var tmp_7 = $this.randR_1 - frei / 2;
    var tmp_8 = 300.0 + r * 2 + 40;
    var tmp_9 = c(15591423);
    rundKnopf($this, g, tmp_7, tmp_8, r, 7, 'Eltern', tmp_9, MalApp$randKnoepfe$lambda_2($this));
  }
  function malfreund($this, g) {
    // Inline function 'kotlin.with' call
    // Inline function 'MalApp.malfreund.<anonymous>' call
    karte(g, 1016, 816, 568, 124, 22, c(16773577));
    sprechblase(g, 1038, 834, 398, 88, pfad([1432, 862, 1466, 880, 1432, 896]));
    kreis(g, 1078, 878, 24, c(16774072));
    leistenBild(g, $this.sprechen_1 || $this.geraeusche_1 ? 6 : 8, 1078.0, 878.0, c(4865932));
    var titelFarbe = $this.blaseFarbe_1.get_rgb_18ix0c_k$() === get_WEISS().get_rgb_18ix0c_k$() ? get_TINTE() : $this.blaseFarbe_1;
    if (textBreite(g, $this.blaseText_1, 16, false) <= 306) {
      text(g, $this.blaseTitel_1, 1116, 872, 24, titelFarbe, true, 0, 306);
      text(g, $this.blaseText_1, 1116, 899, 16, get_TINTE(), false, 0, 306);
    } else {
      var mitte = $this.blaseText_1.length / 2 | 0;
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = get_indices_1($this.blaseText_1);
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      var inductionVariable = tmp0.first_1;
      var last = tmp0.last_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'MalApp.malfreund.<anonymous>.<anonymous>' call
          var it = element;
          if (charSequenceGet($this.blaseText_1, it) === _Char___init__impl__6a9atx(32)) {
            destination.add_utx5q5_k$(element);
          }
        }
         while (!(element === last));
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.minByOrNull' call
        var iterator = destination.iterator_jk1svi_k$();
        if (!iterator.hasNext_bitz1p_k$()) {
          tmp$ret$3 = null;
          break $l$block_0;
        }
        var minElem = iterator.next_20eer_k$();
        if (!iterator.hasNext_bitz1p_k$()) {
          tmp$ret$3 = minElem;
          break $l$block_0;
        }
        // Inline function 'MalApp.malfreund.<anonymous>.<anonymous>' call
        var it_0 = minElem;
        var minValue = abs(it_0 - mitte | 0);
        do {
          var e = iterator.next_20eer_k$();
          // Inline function 'MalApp.malfreund.<anonymous>.<anonymous>' call
          var v = abs(e - mitte | 0);
          if (compareTo(minValue, v) > 0) {
            minElem = e;
            minValue = v;
          }
        }
         while (iterator.hasNext_bitz1p_k$());
        tmp$ret$3 = minElem;
      }
      var tmp0_elvis_lhs = tmp$ret$3;
      var trenn = tmp0_elvis_lhs == null ? mitte : tmp0_elvis_lhs;
      text(g, $this.blaseTitel_1, 1116, 864, 21, titelFarbe, true, 0, 306);
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$7 = $this.blaseText_1.substring(0, trenn);
      text(g, tmp$ret$7, 1116, 886, 15, get_TINTE(), false, 0, 306);
      // Inline function 'kotlin.text.substring' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.text.trim' call
      var this_0 = $this.blaseText_1.substring(trenn);
      var tmp$ret$10 = toString_1(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
      text(g, tmp$ret$10, 1116, 906, 15, get_TINTE(), false, 0, 306);
    }
    var rest = $this.kleksBis_1.minus_eruey4_k$(jetztMs());
    var spricht = $this.bewegungAn_1 && rest.compareTo_222nlo_k$(new Long(0, 0)) > 0;
    var tmp;
    if (spricht) {
      // Inline function 'kotlin.Long.div' call
      // Inline function 'kotlin.math.sin' call
      var x = rest.toDouble_ygsx0s_k$() / 110.0;
      // Inline function 'kotlin.math.abs' call
      var x_0 = Math.sin(x);
      tmp = -6 * Math.abs(x_0);
    } else {
      tmp = 0.0;
    }
    var huepf = tmp;
    var tmp_0 = 878 + huepf;
    var tmp_1;
    if (spricht) {
      // Inline function 'kotlin.Long.div' call
      // Inline function 'kotlin.Long.rem' call
      tmp_1 = rest.div_c9tht9_k$(toLong(160)).rem_1bnzvu_k$(toLong(2)).equals(new Long(0, 0));
    } else {
      tmp_1 = false;
    }
    kleks(g, 1522, tmp_0, tmp_1);
    var tmp_2 = rund($this, 1522.0, 878.0, 54.0);
    $this.knopf_azykd7_k$(tmp_2, MalApp$malfreund$lambda($this));
    return Unit_instance;
  }
  function blatt($this, g) {
    var alt = g.get_clip_wok5uh_k$();
    var lage = g.get_transform_px941v_k$();
    g.translate_cys4vy_k$($this.bx0__1, $this.by0__1);
    g.scale_sr20cm_k$($this.bm_1, $this.bm_1);
    g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(0.0, 0.0, 1116, 700, 52.0 / $this.bm_1, 52.0 / $this.bm_1));
    $this.bild_1.zeichne_qv1s7a_k$(g, 0, 0, 1116, 700, MalApp$blatt$lambda($this));
    if (!($this.spiegel_1 === 0)) {
      var cx = 1116 / 2.0;
      var cy = 700 / 2.0;
      var tmp = g;
      // Inline function 'kotlin.floatArrayOf' call
      var tmp$ret$0 = new Float32Array([4.0, 12.0]);
      tmp.stroke_1 = new BasicStroke(3.0, 1, 1, 10.0, tmp$ret$0, 0.0);
      var _iterator__ex2g4s = listOf_0([to(c(16777215, 200), 1.0), to(c(7097842, 150), 0.0)]).iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var halb = _iterator__ex2g4s.next_20eer_k$();
        g.set_color_rdzxj6_k$(halb.first_1);
        var v = halb.second_1;
        if ($this.spiegel_1 === 1) {
          g.draw_3xuw63_k$(Double_4.new_fx_awt_geom_Line2D_Double_kw2szu_k$(cx + v, 0.0, cx + v, 700));
        } else {
          var inductionVariable = 0;
          if (inductionVariable < 6)
            do {
              var k = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              var a = k * 3.141592653589793 / 6;
              // Inline function 'kotlin.math.cos' call
              var tmp_0 = cx - 900 * Math.cos(a) + v;
              // Inline function 'kotlin.math.sin' call
              var tmp_1 = cy - 900 * Math.sin(a);
              // Inline function 'kotlin.math.cos' call
              var tmp_2 = cx + 900 * Math.cos(a) + v;
              // Inline function 'kotlin.math.sin' call
              var tmp$ret$4 = Math.sin(a);
              g.draw_3xuw63_k$(Double_4.new_fx_awt_geom_Line2D_Double_kw2szu_k$(tmp_0, tmp_1, tmp_2, cy + 900 * tmp$ret$4));
            }
             while (inductionVariable < 6);
        }
      }
    }
    var gewaehlt = $this.werkzeug_1 === 11 && $this.stempelArt_1 === 0 ? $this.bild_1.figur_kz4ghp_k$($this.auswahl_1) : null;
    if ($this.stempelAktiv_1) {
      var vorschau = new Figur(new Long(0, 0), $this.stempelArt_1, $this.stempelNr_1, $this.sx_1, $this.sy_1, $this.sgr_1, 0.0, $this.get_aktuelleFarbe_w4s9y_k$(), null);
      // Inline function 'lokal' call
      var alt_0 = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(0), numberToDouble(0));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(1.0 === 1.0)) {
        g.scale_sr20cm_k$(1.0, 1.0);
      }
      // Inline function 'MalApp.blatt.<anonymous>' call
      $this.bild_1.maleFigur_b5ocst_k$(g, vorschau, null);
      g.set_transform_jqh5mt_k$(alt_0);
    } else if (!(gewaehlt == null)) {
      // Inline function 'lokal' call
      var alt_1 = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(0), numberToDouble(0));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(1.0 === 1.0)) {
        g.scale_sr20cm_k$(1.0, 1.0);
      }
      // Inline function 'MalApp.blatt.<anonymous>' call
      var rahmen = gewaehlt.lage_1z11v_k$().createTransformedShape_yts5ur_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(-36.0, -36.0, 72.0, 72.0, 12.0, 12.0));
      g.set_color_rdzxj6_k$(get_WEISS());
      g.stroke_1 = strich(5.5);
      g.draw_3xuw63_k$(rahmen);
      g.set_color_rdzxj6_k$(get_AKZENT());
      var tmp_3 = g;
      // Inline function 'kotlin.floatArrayOf' call
      var tmp$ret$5 = new Float32Array([9.0, 8.0]);
      tmp_3.stroke_1 = new BasicStroke(2.6, 1, 1, 10.0, tmp$ret$5, 0.0);
      g.draw_3xuw63_k$(rahmen);
      var weg = gewaehlt.ecke_gmnuwo_k$(-36.0, -36.0);
      kreis(g, weg.x_1, weg.y_1, 17, c(16734815), get_WEISS(), 3.0);
      linie(g, weg.x_1 - 6, weg.y_1 - 6, weg.x_1 + 6, weg.y_1 + 6, get_WEISS(), 3.5);
      linie(g, weg.x_1 + 6, weg.y_1 - 6, weg.x_1 - 6, weg.y_1 + 6, get_WEISS(), 3.5);
      var dreh = gewaehlt.ecke_gmnuwo_k$(36.0, 36.0);
      kreis(g, dreh.x_1, dreh.y_1, 17, get_AKZENT(), get_WEISS(), 3.0);
      g.set_color_rdzxj6_k$(get_WEISS());
      g.stroke_1 = strich(2.8);
      g.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(dreh.x_1 - 8, dreh.y_1 - 8, 16.0, 16.0, 30.0, 250.0, 0));
      form(g, pfad([dreh.x_1 + 3, dreh.y_1 - 9, dreh.x_1 + 11, dreh.y_1 - 6, dreh.x_1 + 5, dreh.y_1]), get_WEISS(), null);
      g.set_transform_jqh5mt_k$(alt_1);
    } else if (!isNaN_0($this.mausX_1) && false && $this.stempelArt_1 === 0 && !($this.werkzeug_1 === 7) && !($this.werkzeug_1 === 11) && $this.overlay_1 === 0) {
      var r = ringRadius($this);
      kreis(g, $this.mausX_1, $this.mausY_1, r, null, get_WEISS(), 3.2);
      kreis(g, $this.mausX_1, $this.mausY_1, r, null, get_TINTE(), 1.3);
    }
    g.set_transform_jqh5mt_k$(lage);
    g.set_clip_sfio55_k$(alt);
  }
  function oKnopf($this, form, aktion) {
    $this.overlayKnoepfe_1.add_utx5q5_k$(new Knopf(form, aktion));
  }
  function rahmen($this, g, b, h, titel) {
    var x = (1600 - b) / 2;
    var y = (960 - h) / 2;
    $this.overlayFlaeche_1 = Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(x, y, b, h);
    karte(g, x, y, b, h, 30, get_PAPIER());
    text(g, titel, x + 40, y + 62, 30, get_TINTE());
    var cx = x + b - 50;
    var cy = y + 50;
    kreis(g, cx, cy, 24, c(16734815));
    linie(g, cx - 8, cy - 8, cx + 8, cy + 8, get_WEISS(), 4.5);
    linie(g, cx + 8, cy - 8, cx - 8, cy + 8, get_WEISS(), 4.5);
    var tmp = rund($this, cx, cy, 30.0);
    oKnopf($this, tmp, MalApp$rahmen$lambda($this));
    return to(x, y);
  }
  function grosserKnopf($this, g, x, y, b, h, name, grund, groesse, aktion) {
    kasten(g, x, y + 4, b, h, 18, c(1774656, 40));
    kasten(g, x, y, b, h, 18, grund);
    text(g, name, x + b / 2, y + h / 2 + groesse * 0.36, groesse, get_TINTE(), true, 1, numberToInt(b - 30));
    oKnopf($this, Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(x, y, b, h, 36.0, 36.0), aktion);
  }
  function maleOverlay($this, g) {
    g.set_color_rdzxj6_k$(c(1774656, 150));
    g.fill_miyyos_k$(Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(-4000.0, -4000.0, 8000.0 + 1600, 8000.0 + 960));
    switch ($this.overlay_1) {
      case 1:
        maleGalerie($this, g);
        break;
      case 2:
        maleMischer($this, g);
        break;
      case 3:
        maleElternFrage($this, g);
        break;
      case 4:
        maleElternMenue($this, g);
        break;
      case 5:
        maleDrucken($this, g);
        break;
    }
  }
  function maleDrucken($this, g) {
    var _destruct__k2r9zo = rahmen($this, g, 1100.0, 720.0, 'Drucken');
    var x = _destruct__k2r9zo.component1_7eebsc_k$();
    var y = _destruct__k2r9zo.component2_7eebsb_k$();
    var b = $this.bon_1;
    var ansicht = $this.bonAnsicht_1;
    if (!(b == null) && !(ansicht == null)) {
      var s = 580.0 / (642816 / 700);
      var bb = b.breite_1 * s;
      var bh = b.hoehe_1 * s;
      var px = x + 60;
      var py = y + 96;
      kasten(g, px - 14, py - 10 + 4, bb + 28, bh + 24, 6, c(1774656, 40));
      kasten(g, px - 14, py - 10, bb + 28, bh + 24, 6, c(16645368), c(15129800), 2.0);
      var lage = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(px, py);
      g.scale_sr20cm_k$(s, s);
      g.drawImage_y4oraa_k$(ansicht, 0, 0, null);
      g.set_transform_jqh5mt_k$(lage);
    }
    var rx = x + 510;
    var tmp = y + 100;
    var tmp_0 = listOf_0(['Klein', 'Gro\xDF']);
    var tmp_1 = $this.druckGross_1 ? 1 : 0;
    schalter($this, g, rx, tmp, 'Gr\xF6\xDFe', tmp_0, tmp_1, MalApp$maleDrucken$lambda($this));
    text(g, $this.druckGross_1 ? 'ungef\xE4hr 7 \xD7 11 cm, l\xE4ngs auf der Rolle' : 'ungef\xE4hr 7 \xD7 4,5 cm, quer auf der Rolle', rx, y + 192, 17, get_TINTE_HELL(), false, 0, 520);
    text(g, 'Bondrucker (80-mm-Rolle)', rx, y + 262, 24, get_TINTE());
    var drucker = Plattform_getInstance().get_bonDrucker_iivr0_k$();
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(drucker) === 0) {
      text(g, 'Es ist noch keiner eingestellt.', rx, y + 294, 18, get_TINTE_HELL(), false, 0, 520);
      if (Plattform_getInstance().kannBon_1) {
        var tmp_2 = y + 318;
        var tmp_3 = c(15591423);
        grosserKnopf($this, g, rx, tmp_2, 520.0, 76.0, 'Drucker einstellen (Eltern)', tmp_3, 22, MalApp$maleDrucken$lambda_0($this));
      }
    } else {
      text(g, drucker, rx, y + 294, 18, get_TINTE_HELL(), false, 0, 520);
      if ($this.druckLaeuft_1)
        text(g, 'Bitte warten \u2026', rx, y + 364, 22, get_TINTE());
      else {
        var tmp_4 = y + 318;
        var tmp_5 = c(16765503);
        grosserKnopf($this, g, rx, tmp_4, 520.0, 76.0, 'Bon drucken', tmp_5, 26, MalApp$maleDrucken$lambda_1($this));
      }
    }
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = $this.druckStand_1;
    if (charSequenceLength(this_0) > 0) {
      zeilen($this, g, $this.druckStand_1, rx, y + 430, 18, $this.druckFehler_1 ? c(12986408) : c(3046706), 520);
    }
    linie(g, rx, y + 500, rx + 520, y + 500, c(15786696), 3.0);
    text(g, 'Normaler Drucker', rx, y + 544, 24, get_TINTE());
    text(g, 'In Farbe auf einem ganzen Blatt.', rx, y + 576, 18, get_TINTE_HELL(), false, 0, 520);
    var tmp_6 = y + 596;
    var tmp_7 = c(14543871);
    grosserKnopf($this, g, rx, tmp_6, 520.0, 64.0, 'Auf Papier drucken (A4)', tmp_7, 22, MalApp$maleDrucken$lambda_2($this));
  }
  function zeilen($this, g, text_0, x, y, groesse, farbe, platz) {
    var erste = '';
    var worte = split(text_0, [' ']);
    var i = 0;
    $l$loop: while (true) {
      var tmp;
      if (i < worte.get_size_woubt6_k$()) {
        var tmp_0;
        // Inline function 'kotlin.text.isEmpty' call
        var this_0 = erste;
        if (charSequenceLength(this_0) === 0) {
          tmp_0 = true;
        } else {
          tmp_0 = textBreite(g, erste + ' ' + worte.get_c1px32_k$(i), groesse) <= platz;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      var tmp_1;
      // Inline function 'kotlin.text.isEmpty' call
      var this_1 = erste;
      if (charSequenceLength(this_1) === 0) {
        tmp_1 = worte.get_c1px32_k$(i);
      } else {
        tmp_1 = erste + ' ' + worte.get_c1px32_k$(i);
      }
      erste = tmp_1;
      i = i + 1 | 0;
    }
    text(g, erste, x, y, groesse, farbe, true, 0, platz);
    if (i < worte.get_size_woubt6_k$()) {
      text(g, joinToString_0(drop(worte, i), ' '), x, y + groesse * 1.4, groesse, farbe, true, 0, platz);
    }
  }
  function daumenBild($this, eintrag) {
    var tmp0_safe_receiver = $this.daumen_1.get_wei43m_k$(eintrag.name_1);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    if ($this.daumenLaedt_1.add_utx5q5_k$(eintrag.name_1)) {
      var tmp = Speicher_getInstance();
      tmp.lade_vum060_k$(eintrag, MalApp$daumenBild$lambda($this, eintrag));
    }
    return $this.daumen_1.get_wei43m_k$(eintrag.name_1);
  }
  function maleGalerie($this, g) {
    var _destruct__k2r9zo = rahmen($this, g, 1100.0, 640.0, 'Meine Bilder');
    var x = _destruct__k2r9zo.component1_7eebsc_k$();
    var y = _destruct__k2r9zo.component2_7eebsb_k$();
    if ($this.galerie_1.isEmpty_y1axqb_k$()) {
      text(g, 'Hier ist noch nichts.', 800, y + 290, 28, get_TINTE(), true, 1);
      text(g, 'Mal ein Bild und tippe oben auf \u201ESpeichern\u201C.', 800, y + 334, 20, get_TINTE_HELL(), false, 1);
      return Unit_instance;
    }
    var seiten = ($this.galerie_1.get_size_woubt6_k$() + 7 | 0) / 8 | 0;
    $this.seite_1 = coerceIn_0($this.seite_1, 0, seiten - 1 | 0);
    var inductionVariable = 0;
    if (inductionVariable < 8)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_elvis_lhs = getOrNull($this.galerie_1, imul($this.seite_1, 8) + i | 0);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          break $l$loop;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var datei = tmp;
        var bx = x + 40 + imul(i % 4 | 0, 260);
        var by = y + 110 + imul(i / 4 | 0, 200);
        kasten(g, bx - 4, by - 2, 248, 162, 14, c(8018990, 40));
        var alt = g.get_clip_wok5uh_k$();
        g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(bx, by, 240.0, 150.0, 24.0, 24.0));
        var klein = daumenBild($this, datei);
        if (!(klein == null))
          g.drawImage_623t7i_k$(klein, numberToInt(bx), numberToInt(by), 240, 150, null);
        else {
          g.set_color_rdzxj6_k$(get_WEISS());
          g.fillRect_j7kpmf_k$(numberToInt(bx), numberToInt(by), 240, 150);
        }
        g.set_clip_sfio55_k$(alt);
        kasten(g, bx, by, 240, 150, 12, null, get_TINTE(), 3.0);
        var tmp_0 = Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(bx, by, 240.0, 150.0, 24.0, 24.0);
        oKnopf($this, tmp_0, MalApp$maleGalerie$lambda($this, datei));
      }
       while (inductionVariable < 8);
    if (seiten > 1) {
      var my = y + 570;
      text(g, 'Seite ' + ($this.seite_1 + 1 | 0) + ' von ' + seiten, 800, my + 8, 20, get_TINTE(), true, 1);
      if ($this.seite_1 > 0) {
        kreis(g, 650, my, 30, c(16765503));
        form(g, pfad([660, my - 13, 660, my + 13, 636, my]), get_TINTE(), get_TINTE(), 2.0);
        var tmp_1 = rund($this, 800 - 150.0, my, 34.0);
        oKnopf($this, tmp_1, MalApp$maleGalerie$lambda_0($this));
      }
      if ($this.seite_1 < (seiten - 1 | 0)) {
        kreis(g, 950, my, 30, c(16765503));
        form(g, pfad([940, my - 13, 940, my + 13, 964, my]), get_TINTE(), get_TINTE(), 2.0);
        var tmp_2 = rund($this, 800 + 150.0, my, 34.0);
        oKnopf($this, tmp_2, MalApp$maleGalerie$lambda_1($this));
      }
    }
  }
  function nimmEigeneFarbe($this, f) {
    $this.eigeneFarbe_1 = f;
    $this.farbIndex_1 = get_PALETTE().get_size_woubt6_k$();
    $this.overlay_1 = 0;
    $this.sag$default_1sotp3_k$('Deine eigene Farbe!', 'Die hast du selbst ausgesucht.', f);
  }
  function maleMischer($this, g) {
    var _destruct__k2r9zo = rahmen($this, g, 790.0, 520.0, 'Farben mischen');
    var x = _destruct__k2r9zo.component1_7eebsc_k$();
    var y = _destruct__k2r9zo.component2_7eebsb_k$();
    var stufen = listOf_0([to(0.32, 1.0), to(0.6, 1.0), to(0.9, 1.0), to(0.9, 0.76), to(0.9, 0.52)]);
    var inductionVariable = 0;
    var last = stufen.get_size_woubt6_k$() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var zeile = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 12)
          do {
            var spalte = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var f = Companion_getInstance_9().getHSBColor_j1i5yi_k$(spalte / 12.0, stufen.get_c1px32_k$(zeile).first_1, stufen.get_c1px32_k$(zeile).second_1);
            var cx = x + 76 + imul(spalte, 58);
            var cy = y + 126 + imul(zeile, 58);
            kreis(g, cx, cy, 25, f, c(0, 30), 2.0);
            var tmp = rund($this, cx, cy, 28.0);
            oKnopf($this, tmp, MalApp$maleMischer$lambda($this, f));
          }
           while (inductionVariable_0 < 12);
      }
       while (inductionVariable <= last);
    var extra = listOf_0([get_WEISS(), c(14277081), c(10395294), c(5921370), c(16308149), c(14724222), c(11893326), c(8014378)]);
    var iterator = extra.iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var i = index;
      index = index + 1 | 0;
      var f_0 = iterator.next_20eer_k$();
      var cx_0 = x + 76 + imul(i + 2 | 0, 58);
      var cy_0 = y + 126 + 290 + 12;
      kreis(g, cx_0, cy_0, 25, f_0, c(0, 60), 2.0);
      var tmp_0 = rund($this, cx_0, cy_0, 28.0);
      oKnopf($this, tmp_0, MalApp$maleMischer$lambda_0($this, f_0));
    }
  }
  function maleElternFrage($this, g) {
    var _destruct__k2r9zo = rahmen($this, g, 640.0, 380.0, 'Nur f\xFCr Eltern');
    var x = _destruct__k2r9zo.component1_7eebsc_k$();
    var y = _destruct__k2r9zo.component2_7eebsb_k$();
    text(g, 'Wie viel ist ' + $this.frageA_1 + ' + ' + $this.frageB_1 + '?', 800, y + 160, 40, get_TINTE(), true, 1);
    var iterator = $this.antworten_1.iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var i = index;
      index = index + 1 | 0;
      var a = iterator.next_20eer_k$();
      var tmp = x + 70 + imul(i, 176);
      var tmp_0 = y + 220;
      var tmp_1 = a.toString();
      var tmp_2 = c(16765503);
      grosserKnopf($this, g, tmp, tmp_0, 150.0, 90.0, tmp_1, tmp_2, 36, MalApp$maleElternFrage$lambda($this, a));
    }
  }
  function schalter($this, g, x, y, name, wahl, gewaehlt, setze) {
    text(g, name, x, y + 36, 22, get_TINTE());
    var b = wahl.get_size_woubt6_k$() === 2 ? 96.0 : 112.0;
    var x0 = x + 520 - wahl.get_size_woubt6_k$() * b;
    kasten(g, x0 - 4, y + 2, wahl.get_size_woubt6_k$() * b + 8, 56, 28, c(15590352));
    var iterator = wahl.iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var i = index;
      index = index + 1 | 0;
      var w = iterator.next_20eer_k$();
      if (i === gewaehlt) {
        kasten(g, x0 + i * b, y + 6, b, 48, 24, c(16765503), get_TINTE(), 2.5);
      }
      text(g, w, x0 + i * b + b / 2, y + 37, 18, get_TINTE(), i === gewaehlt, 1, numberToInt(b) - 12 | 0);
      var tmp = Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(x0 + i * b, y, b, 60.0, 48.0, 48.0);
      oKnopf($this, tmp, MalApp$schalter$lambda(setze, i));
    }
  }
  function sucheUpdate($this) {
    $this.updateStand_1 = 'Suche nach einer neuen Version \u2026';
    var tmp = Plattform_getInstance();
    tmp.sucheUpdate_t7zvjn_k$(MalApp$sucheUpdate$lambda($this));
  }
  function installiereUpdate($this) {
    $this.updateLaeuft_1 = true;
    $this.updateStand_1 = 'Lade die neue Version \u2026';
    var tmp = Plattform_getInstance();
    tmp.installiereUpdate_oq3eoc_k$(MalApp$installiereUpdate$lambda($this));
  }
  function maleElternMenue($this, g) {
    var _destruct__k2r9zo = rahmen($this, g, 1240.0, 720.0, 'Einstellungen');
    var x = _destruct__k2r9zo.component1_7eebsc_k$();
    var y = _destruct__k2r9zo.component2_7eebsb_k$();
    var lx = x + 50;
    var tmp = y + 100;
    var tmp_0 = listOf_0(['An', 'Aus']);
    var tmp_1 = $this.sprechen_1 ? 0 : 1;
    schalter($this, g, lx, tmp, 'Kleks spricht', tmp_0, tmp_1, MalApp$maleElternMenue$lambda($this));
    var tmp_2 = y + 168;
    var tmp_3 = listOf_0(['An', 'Aus']);
    var tmp_4 = $this.geraeusche_1 ? 0 : 1;
    schalter($this, g, lx, tmp_2, 'Ger\xE4usche', tmp_3, tmp_4, MalApp$maleElternMenue$lambda_0($this));
    var tmp_5 = y + 236;
    var tmp_6 = listOf_0(['Langsam', 'Normal', 'Schnell']);
    var tmp_7 = $this.tempo_1;
    schalter($this, g, lx, tmp_5, 'Sprechtempo', tmp_6, tmp_7, MalApp$maleElternMenue$lambda_1($this));
    var tmp_8 = y + 304;
    var tmp_9 = listOf_0(['An', 'Aus']);
    var tmp_10 = $this.bewegungAn_1 ? 0 : 1;
    schalter($this, g, lx, tmp_8, 'Tiere bewegen sich', tmp_9, tmp_10, MalApp$maleElternMenue$lambda_2($this));
    text(g, 'Sterne: ' + $this.wiese_1.sterne_1, lx, y + 412, 22, get_TINTE());
    var tmp_11 = lx + 250;
    var tmp_12 = y + 376;
    var tmp_13 = $this.loeschenBestaetigen_1 ? 'Wirklich? Noch mal tippen' : 'Zur\xFCcksetzen';
    var tmp_14 = c(16769246);
    grosserKnopf($this, g, tmp_11, tmp_12, 270.0, 56.0, tmp_13, tmp_14, 18, MalApp$maleElternMenue$lambda_3($this));
    var ky = y + 448;
    if (Plattform_getInstance().kannBon_1) {
      var name = Plattform_getInstance().get_bonDrucker_iivr0_k$();
      var tmp_15 = ky;
      var tmp_16;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(name) === 0) {
        tmp_16 = 'Bondrucker einstellen (80 mm)';
      } else {
        tmp_16 = 'Bondrucker: ' + name;
      }
      var tmp_17 = tmp_16;
      var tmp_18 = c(15591423);
      grosserKnopf($this, g, lx, tmp_15, 520.0, 56.0, tmp_17, tmp_18, 18, MalApp$maleElternMenue$lambda_4($this));
      ky = ky + 66;
    }
    if (false) {
      var tmp_19 = ky;
      var tmp_20 = c(14677464);
      grosserKnopf($this, g, lx, tmp_19, 520.0, 56.0, 'Bilder-Ordner \xF6ffnen', tmp_20, 18, MalApp$maleElternMenue$lambda_5);
      ky = ky + 66;
    }
    if (false) {
      var tmp_21 = ky;
      var tmp_22 = c(14543871);
      grosserKnopf($this, g, lx, tmp_21, 520.0, 56.0, 'Vollbild an / aus  (F11)', tmp_22, 18, MalApp$maleElternMenue$lambda_6($this));
      ky = ky + 66;
    }
    var tmp_23 = ky;
    var tmp_24 = c(15590352);
    grosserKnopf($this, g, lx, tmp_23, 520.0, 56.0, 'Farbenfreunde beenden', tmp_24, 18, MalApp$maleElternMenue$lambda_7($this));
    var rx = x + 640;
    kasten(g, rx, y + 96, 550.0, 574.0, 26, get_WEISS(), c(15786696), 3.0);
    logo(g, rx + 62, y + 160, 1.5);
    text(g, 'Farbenfreunde', rx + 120, y + 158, 32, get_TINTE());
    text(g, 'Version ' + Plattform_getInstance().version_1 + ' f\xFCr ' + Plattform_getInstance().name_1, rx + 120, y + 190, 18, get_TINTE_HELL(), false, 0, 400);
    text(g, 'Deine Bilder liegen hier:', rx + 36, y + 262, 18, get_TINTE());
    text(g, Speicher_getInstance().get_ort_18iyyg_k$(), rx + 36, y + 288, 16, get_TINTE_HELL(), false, 0, 480);
    text(g, 'Spiele: ' + $this.wiese_1.spiele_1.get_size_woubt6_k$() + '   \xB7   Bilder: ' + Speicher_getInstance().bilder_myzlsk_k$().get_size_woubt6_k$() + '   \xB7   Sterne: ' + $this.wiese_1.sterne_1, rx + 36, y + 334, 16, get_TINTE_HELL(), false, 0, 480);
    linie(g, rx + 30, y + 366, rx + 520, y + 366, c(15786696), 3.0);
    text(g, 'Update', rx + 36, y + 412, 24, get_TINTE());
    if (!Plattform_getInstance().kannUpdate_1) {
      text(g, 'Neue Versionen gibt es als Paket zum Entpacken.', rx + 36, y + 448, 17, get_TINTE_HELL(), false, 0, 480);
    } else {
      var tmp_25;
      var tmp_26;
      // Inline function 'kotlin.text.isEmpty' call
      var this_0 = $this.updateStand_1;
      if (charSequenceLength(this_0) === 0) {
        tmp_26 = !($this.updateNeu_1 == null);
      } else {
        tmp_26 = false;
      }
      if (tmp_26) {
        tmp_25 = 'Version ' + $this.updateNeu_1 + ' ist da.';
      } else {
        tmp_25 = $this.updateStand_1;
      }
      var text_0 = tmp_25;
      var tmp_27;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(text_0) === 0) {
        tmp_27 = 'Hier holst du dir die neueste Version.';
      } else {
        tmp_27 = text_0;
      }
      text(g, tmp_27, rx + 36, y + 448, 18, !($this.updateNeu_1 == null) ? c(3046706) : get_TINTE_HELL(), !($this.updateNeu_1 == null), 0, 480);
      if ($this.updateLaeuft_1)
        text(g, 'Bitte warten \u2026', rx + 36, y + 520, 20, get_TINTE());
      else if (!($this.updateNeu_1 == null)) {
        var tmp_28 = rx + 36;
        var tmp_29 = y + 480;
        var tmp_30 = 'Version ' + $this.updateNeu_1 + ' installieren';
        var tmp_31 = c(12185800);
        grosserKnopf($this, g, tmp_28, tmp_29, 478.0, 72.0, tmp_30, tmp_31, 22, MalApp$maleElternMenue$lambda_8($this));
      } else {
        var tmp_32 = rx + 36;
        var tmp_33 = y + 480;
        var tmp_34 = c(16765503);
        grosserKnopf($this, g, tmp_32, tmp_33, 478.0, 72.0, 'Nach Update suchen', tmp_34, 22, MalApp$maleElternMenue$lambda_9($this));
      }
      text(g, 'Android fragt vor dem Installieren noch einmal nach.', rx + 36, y + 590, 15, get_TINTE_HELL(), false, 0, 480);
    }
  }
  function MalApp$spruehTimer$lambda(this$0) {
    return () => {
      neuMalen_0(this$0, this$0.bild_1.spruehen_sug1lg_k$());
      return Unit_instance;
    };
  }
  function MalApp$kleksTimer$lambda(this$0) {
    return () => {
      kleksTick(this$0);
      return Unit_instance;
    };
  }
  function MalApp$lebenTimer$lambda(this$0) {
    return () => {
      lebenTick(this$0);
      return Unit_instance;
    };
  }
  function MalApp$spielTimer$lambda(this$0) {
    return () => {
      var jetzt = jetztMs();
      var dt = coerceIn(jetzt.minus_eruey4_k$(this$0.letzterTick_1), new Long(0, 0), new Long(100, 0));
      this$0.letzterTick_1 = jetzt;
      var tmp;
      if (this$0.modus_1 === 1 && this$0.wiese_1.tick_mp7jeh_k$(dt)) {
        this$0.host_1.neuZeichnen_2f2kta_k$();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function MalApp$lambda(this$0) {
    return (neu, _unused_var__etf5q3) => {
      this$0.updateNeu_1 = neu;
      var tmp;
      if (!(neu == null)) {
        this$0.host_1.neuZeichnen_2f2kta_k$();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function MalApp$ladeBild$lambda(this$0) {
    return (geladen) => {
      var tmp;
      if (geladen == null) {
        this$0.sag$default_1sotp3_k$('Oh nein!', 'Das Bild l\xE4sst sich nicht \xF6ffnen.');
        tmp = Unit_instance;
      } else {
        if (this$0.bild_1.geaendert_1) {
          speichereDatei(this$0);
        }
        this$0.bild_1.laden_do3ne6_k$(geladen);
        this$0.overlay_1 = 0;
        this$0.auswahl_1 = new Long(-1, -1);
        this$0.sag$default_1sotp3_k$('Da ist es wieder!', 'Mal einfach weiter.');
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function MalApp$druckeBon$lambda(this$0) {
    return (stand, fehler, fertig) => {
      this$0.druckStand_1 = stand;
      this$0.druckFehler_1 = fehler;
      var tmp;
      if (fertig) {
        this$0.druckLaeuft_1 = false;
        var tmp_0;
        if (!fehler) {
          Klang_getInstance().ding_oqffam_k$();
          this$0.sag$default_1sotp3_k$('Fertig!', 'Dein Bild kommt aus dem Drucker.');
          tmp_0 = Unit_instance;
        }
        tmp = tmp_0;
      }
      this$0.host_1.neuZeichnen_2f2kta_k$();
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda(this$0) {
    return () => {
      this$0.neuesBlatt_4obuhx_k$();
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda_0(this$0) {
    return () => {
      oeffneGalerie(this$0);
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda_1(this$0) {
    return () => {
      this$0.speichern_1549hx_k$();
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda_2(this$0) {
    return () => {
      this$0.zurueck_foixfl_k$();
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda_3(this$0) {
    return () => {
      this$0.vor_wc7v1z_k$();
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda_4(this$0) {
    return () => {
      this$0.drucken_s21zs_k$();
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda_5(this$0) {
    return () => {
      this$0.betreteSpiele_ag4gsp_k$();
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda_6(this$0) {
    return () => {
      this$0.verlasseSpiele_eqyu27_k$();
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda_7(this$0) {
    return () => {
      oeffneEltern(this$0);
      return Unit_instance;
    };
  }
  function MalApp$obereLeiste$lambda_8(this$0) {
    return () => {
      schalteSprechen(this$0);
      return Unit_instance;
    };
  }
  function MalApp$werkzeugLeiste$lambda(this$0) {
    return () => {
      schalteSpiegel(this$0);
      return Unit_instance;
    };
  }
  function MalApp$werkzeuge$lambda(this$0, $i) {
    return () => {
      waehleWerkzeug(this$0, $i);
      return Unit_instance;
    };
  }
  function MalApp$dicken$lambda(this$0, $i) {
    return () => {
      waehleDicke(this$0, $i);
      return Unit_instance;
    };
  }
  function MalApp$vorlagen$lambda(this$0, $i) {
    return () => {
      waehleReiter(this$0, $i);
      return Unit_instance;
    };
  }
  function MalApp$vorlagen$lambda_0($frei, this$0, $i) {
    return () => {
      var tmp;
      if ($frei) {
        waehleVorlage(this$0, $i);
        tmp = Unit_instance;
      } else {
        var fehlen = get_BELOHNUNG_AB().get_c1px32_k$($i - 8 | 0) - this$0.wiese_1.sterne_1 | 0;
        this$0.sag$default_1sotp3_k$(get_STICKER().get_c1px32_k$($i).name_1, 'Noch ' + fehlen + ' ' + (fehlen === 1 ? 'Stern' : 'Sterne') + '! Spiel ein Spiel auf der Spielewiese.');
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function MalApp$farben$lambda(this$0, $i) {
    return () => {
      waehleFarbe(this$0, $i);
      return Unit_instance;
    };
  }
  function MalApp$farben$lambda_0(this$0) {
    return () => {
      this$0.overlay_1 = 2;
      this$0.sag$default_1sotp3_k$('Farben mischen', 'Such dir deine eigene Farbe aus.');
      return Unit_instance;
    };
  }
  function MalApp$malfreundBreit$lambda(this$0) {
    return () => {
      malaufgabe(this$0);
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda(this$0) {
    return () => {
      schalteSpiegel(this$0);
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda_0(this$0) {
    return () => {
      this$0.zurueck_foixfl_k$();
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda_1(this$0) {
    return () => {
      this$0.vor_wc7v1z_k$();
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda_2(this$0) {
    return () => {
      this$0.neuesBlatt_4obuhx_k$();
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda_3(this$0) {
    return () => {
      this$0.speichern_1549hx_k$();
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda_4(this$0) {
    return () => {
      oeffneGalerie(this$0);
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda_5(this$0) {
    return () => {
      this$0.drucken_s21zs_k$();
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda_6(this$0) {
    return () => {
      this$0.betreteSpiele_ag4gsp_k$();
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda_7(this$0) {
    return () => {
      schalteSprechen(this$0);
      return Unit_instance;
    };
  }
  function MalApp$leisteBreit$lambda_8(this$0) {
    return () => {
      oeffneEltern(this$0);
      return Unit_instance;
    };
  }
  function MalApp$randKnoepfe$lambda(this$0) {
    return () => {
      this$0.verlasseSpiele_eqyu27_k$();
      return Unit_instance;
    };
  }
  function MalApp$randKnoepfe$lambda_0(this$0) {
    return () => {
      this$0.wiese_1.betreten_ls8gqf_k$();
      return Unit_instance;
    };
  }
  function MalApp$randKnoepfe$lambda_1(this$0) {
    return () => {
      schalteSprechen(this$0);
      return Unit_instance;
    };
  }
  function MalApp$randKnoepfe$lambda_2(this$0) {
    return () => {
      oeffneEltern(this$0);
      return Unit_instance;
    };
  }
  function MalApp$malfreund$lambda(this$0) {
    return () => {
      var tmp;
      if (this$0.modus_1 === 1) {
        this$0.wiese_1.hilfe_qhdlc6_k$();
        tmp = Unit_instance;
      } else {
        malaufgabe(this$0);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function MalApp$blatt$lambda(this$0) {
    return (it) => regung(this$0, it);
  }
  function MalApp$rahmen$lambda(this$0) {
    return () => {
      this$0.overlay_1 = 0;
      return Unit_instance;
    };
  }
  function MalApp$maleDrucken$lambda(this$0) {
    return (it) => {
      this$0.druckGross_1 = it === 1;
      neueVorschau(this$0);
      return Unit_instance;
    };
  }
  function MalApp$maleDrucken$lambda_0(this$0) {
    return () => {
      oeffneEltern(this$0);
      return Unit_instance;
    };
  }
  function MalApp$maleDrucken$lambda_1(this$0) {
    return () => {
      druckeBon(this$0);
      return Unit_instance;
    };
  }
  function MalApp$maleDrucken$lambda_2(this$0) {
    return () => {
      var tmp0_safe_receiver = this$0.druckBild_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        // Inline function 'MalApp.maleDrucken.<anonymous>.<anonymous>' call
        Plattform_getInstance().drucken_2oiy6q_k$(tmp0_safe_receiver);
      }
      return Unit_instance;
    };
  }
  function MalApp$daumenBild$lambda(this$0, $eintrag) {
    return (voll) => {
      var tmp;
      if (!(voll == null)) {
        var klein = new BufferedImage(480, 300, 1);
        var g = klein.createGraphics_gx8crr_k$();
        schoen(g);
        g.drawImage_623t7i_k$(voll, 0, 0, 480, 300, null);
        g.dispose_3nnxhr_k$();
        var tmp0 = this$0.daumen_1;
        // Inline function 'kotlin.collections.set' call
        var key = $eintrag.name_1;
        tmp0.put_4fpzoq_k$(key, klein);
        this$0.host_1.neuZeichnen_2f2kta_k$();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function MalApp$maleGalerie$lambda(this$0, $datei) {
    return () => {
      ladeBild(this$0, $datei);
      return Unit_instance;
    };
  }
  function MalApp$maleGalerie$lambda_0(this$0) {
    return () => {
      var _unary__edvuaz = this$0.seite_1;
      this$0.seite_1 = _unary__edvuaz - 1 | 0;
      return Unit_instance;
    };
  }
  function MalApp$maleGalerie$lambda_1(this$0) {
    return () => {
      var _unary__edvuaz = this$0.seite_1;
      this$0.seite_1 = _unary__edvuaz + 1 | 0;
      return Unit_instance;
    };
  }
  function MalApp$maleMischer$lambda(this$0, $f) {
    return () => {
      nimmEigeneFarbe(this$0, $f);
      return Unit_instance;
    };
  }
  function MalApp$maleMischer$lambda_0(this$0, $f) {
    return () => {
      nimmEigeneFarbe(this$0, $f);
      return Unit_instance;
    };
  }
  function MalApp$maleElternFrage$lambda(this$0, $a) {
    return () => {
      this$0.overlay_1 = $a === (this$0.frageA_1 + this$0.frageB_1 | 0) ? 4 : 0;
      this$0.updateStand_1 = '';
      this$0.loeschenBestaetigen_1 = false;
      return Unit_instance;
    };
  }
  function MalApp$schalter$lambda($setze, $i) {
    return () => {
      $setze($i);
      return Unit_instance;
    };
  }
  function MalApp$sucheUpdate$lambda(this$0) {
    return (neu, fehler) => {
      this$0.updateNeu_1 = neu;
      this$0.updateStand_1 = !(fehler == null) ? 'Das hat nicht geklappt: ' + fehler : neu == null ? 'Die App ist auf dem neuesten Stand.' : 'Version ' + neu + ' ist da.';
      this$0.host_1.neuZeichnen_2f2kta_k$();
      return Unit_instance;
    };
  }
  function MalApp$installiereUpdate$lambda(this$0) {
    return (stand, fertig) => {
      this$0.updateStand_1 = stand;
      var tmp;
      if (fertig) {
        this$0.updateLaeuft_1 = false;
        tmp = Unit_instance;
      }
      this$0.host_1.neuZeichnen_2f2kta_k$();
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda(this$0) {
    return (it) => {
      setzeSprechen(this$0, it === 0);
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda_0(this$0) {
    return (it) => {
      setzeGeraeusche(this$0, it === 0);
      var tmp;
      if (it === 0) {
        Klang_getInstance().ding_oqffam_k$();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda_1(this$0) {
    return (it) => {
      this$0.tempo_1 = it;
      Sprecher_instance.tempo_1 = it;
      Speicher_getInstance().setzeWert_a750fh_k$('tempo', it.toString());
      this$0.sag$default_1sotp3_k$('So spreche ich jetzt.', 'Gef\xE4llt dir das Tempo?');
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda_2(this$0) {
    return (it) => {
      this$0.bewegungAn_1 = it === 0;
      Speicher_getInstance().setzeWert_a750fh_k$('bewegung', this$0.bewegungAn_1 ? 'an' : 'aus');
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda_3(this$0) {
    return () => {
      var tmp;
      if (this$0.loeschenBestaetigen_1) {
        this$0.wiese_1.loescheStand_gp4bwp_k$();
        this$0.loeschenBestaetigen_1 = false;
        tmp = Unit_instance;
      } else {
        this$0.loeschenBestaetigen_1 = true;
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda$lambda(this$0) {
    return () => {
      this$0.druckStand_1 = '';
      this$0.host_1.neuZeichnen_2f2kta_k$();
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda_4(this$0) {
    return () => {
      var tmp = Plattform_getInstance();
      tmp.waehleBonDrucker_ll0fgp_k$(MalApp$maleElternMenue$lambda$lambda(this$0));
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda_5() {
    Plattform_getInstance().oeffneOrdner_2f17uf_k$();
    return Unit_instance;
  }
  function MalApp$maleElternMenue$lambda_6(this$0) {
    return () => {
      this$0.overlay_1 = 0;
      this$0.vollbild_w5vs88_k$();
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda_7(this$0) {
    return () => {
      this$0.beenden_8j4qkx_k$();
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda_8(this$0) {
    return () => {
      installiereUpdate(this$0);
      return Unit_instance;
    };
  }
  function MalApp$maleElternMenue$lambda_9(this$0) {
    return () => {
      sucheUpdate(this$0);
      return Unit_instance;
    };
  }
  var properties_initialized_App_kt_kalemn;
  function _init_properties_App_kt__fk8usv() {
    if (!properties_initialized_App_kt_kalemn) {
      properties_initialized_App_kt_kalemn = true;
      DICKEN = listOf_0([4.0, 9.0, 16.0, 26.0]);
      DICKEN_NAMEN = listOf_0(['Ganz d\xFCnn', 'D\xFCnn', 'Dick', 'Ganz dick']);
      LOB = listOf_0(['Wow, das wird toll!', 'Du malst ja super!', 'So sch\xF6ne Farben!', 'Das gef\xE4llt mir richtig gut!']);
      AUFGABEN = listOf_0(['Malst du mir eine Sonne?', 'Kannst du ein Haus malen?', 'Mal doch mal einen Regenbogen!', 'Wie sieht dein Lieblingstier aus?', 'Malst du einen Baum mit \xC4pfeln?', 'Kannst du das Meer malen?', 'Mal ein Bild f\xFCr jemanden, den du lieb hast!', 'Mal mal ein lustiges Monster!']);
      SPIEGEL_ORT = new Pair(116.0, 872.0);
    }
  }
  function buntstift(_this__u8e3s4, koerper, mine) {
    kasten(_this__u8e3s4, -6, -22, 12, 32, 3, koerper, get_TINTE(), 2.0);
    form(_this__u8e3s4, pfad([-6, 10, 6, 10, 0, 22]), c(15980977), get_TINTE(), 2.0);
    form(_this__u8e3s4, pfad([-2.6, 17, 2.6, 17, 0, 22]), mine, null);
  }
  function werkzeugBild(_this__u8e3s4, nr, cx, cy, massstab, muster) {
    massstab = massstab === VOID ? 1.0 : massstab;
    muster = muster === VOID ? 0 : muster;
    switch (nr) {
      case 10:
        // Inline function 'lokal' call

        var alt = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(0.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        var w = -3.141592653589793 / 4;
        _this__u8e3s4.set_color_rdzxj6_k$(c(15022389));
        musterStempel(_this__u8e3s4, muster, -12.0, 11.0, 8.5, w, 0);
        _this__u8e3s4.set_color_rdzxj6_k$(c(2001125));
        musterStempel(_this__u8e3s4, muster, 1.0, -1.0, 8.5, w, 1);
        _this__u8e3s4.set_color_rdzxj6_k$(c(4431943));
        musterStempel(_this__u8e3s4, muster, 13.0, -13.0, 8.5, w, 2);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt);
        break;
      case 11:
        // Inline function 'lokal' call

        var alt_0 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(0.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        var hand = Area.new_fx_awt_geom_Area_5l7ege_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(-10.0, -3.0, 21.0, 22.0, 12.0, 12.0));
        var _iterator__ex2g4s = listOf_0([to(-10.0, -15.0), to(-4.6, -20.0), to(0.8, -20.0), to(6.2, -16.0)]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
          var x = _destruct__k2r9zo.component1_7eebsc_k$();
          var y = _destruct__k2r9zo.component2_7eebsb_k$();
          hand.add_q9nwww_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(x, y, 4.8, 22.0, 4.8, 4.8)));
        }

        var daumen = Companion_instance_14.getRotateInstance_wd3shs_k$(bogenmass(-35.0), -10.0, 8.0).createTransformedShape_yts5ur_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(-20.0, 5.0, 14.0, 5.6, 5.6, 5.6));
        hand.add_q9nwww_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(daumen));
        form(_this__u8e3s4, hand, c(16767411), get_TINTE(), 2.0);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_0);
        break;
      case 0:
        // Inline function 'lokal' call

        var alt_1 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(40.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(40.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        buntstift(_this__u8e3s4, c(15022389), c(15022389));
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_1);
        break;
      case 1:
        // Inline function 'lokal' call

        var alt_2 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(40.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(40.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        kasten(_this__u8e3s4, -4, -24, 8, 26, 3, c(11565637), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, -5.5, 1, 11, 8, 2, c(13225686), get_TINTE(), 2.0);
        var haare = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
        haare.moveTo_ltzpwk_k$(-5.5, 9.0);
        haare.lineTo_a1jkg1_k$(5.5, 9.0);
        haare.quadTo_w4y8r6_k$(6.0, 18.0, 0.0, 25.0);
        haare.quadTo_w4y8r6_k$(-6.0, 18.0, -5.5, 9.0);
        form(_this__u8e3s4, haare, c(2001125), get_TINTE(), 2.0);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_2);
        break;
      case 2:
        // Inline function 'lokal' call

        var alt_3 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(40.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(40.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        kasten(_this__u8e3s4, -7, -22, 14, 34, 3, c(16635957), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, -7, -10, 14, 14, 0, c(16361509), get_TINTE(), 2.0);
        form(_this__u8e3s4, pfad([-5, 12, 5, 12, 2, 23, -2, 23]), c(16635957), get_TINTE(), 2.0);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_3);
        break;
      case 3:
        // Inline function 'lokal' call

        var alt_4 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(40.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(40.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        kasten(_this__u8e3s4, -6.5, -23, 13, 30, 5, c(4431943), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, -4, 7, 8, 9, 2, c(3046706), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, -2, 16, 4, 7, 2, c(1793568), get_TINTE(), 1.5);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_4);
        break;
      case 4:
        // Inline function 'lokal' call

        var alt_5 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(0.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        kasten(_this__u8e3s4, -4, -6, 22, 28, 5, c(44225), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, 2, -13, 10, 7, 2, c(13225686), get_TINTE(), 2.0);
        var _iterator__ex2g4s_0 = listOf_0([new Triple(-10, -14, 2.4), new Triple(-17, -9, 2.0), new Triple(-13, -21, 1.8), new Triple(-21, -18, 2.2), new Triple(-6, -20, 1.6), new Triple(-22, -3, 1.6)]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
          var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.next_20eer_k$();
          var x_0 = _destruct__k2r9zo_0.component1_7eebsc_k$();
          var y_0 = _destruct__k2r9zo_0.component2_7eebsb_k$();
          var r = _destruct__k2r9zo_0.component3_7eebsa_k$();
          kreis(_this__u8e3s4, x_0, y_0, r, c(44225));
        }

        _this__u8e3s4.set_transform_jqh5mt_k$(alt_5);
        break;
      case 5:
        // Inline function 'lokal' call

        var alt_6 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(40.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(40.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        var tmp = -22.0;
        // Inline function 'kotlin.floatArrayOf' call

        var tmp_0 = new Float32Array([0.0, 0.2, 0.4, 0.6, 0.8, 1.0]);
        // Inline function 'kotlin.collections.toTypedArray' call

        var this_0 = get_REGENBOGEN();
        var tmp$ret$1 = copyToArray(this_0);
        var verlauf = new LinearGradientPaint(0.0, tmp, 0.0, 10.0, tmp_0, tmp$ret$1);
        buntstift(_this__u8e3s4, verlauf, c(9315498));
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_6);
        break;
      case 6:
        // Inline function 'lokal' call

        var alt_7 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(40.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(40.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        buntstift(_this__u8e3s4, c(15753874), c(15753874));
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_7);
        // Inline function 'lokal' call

        var alt_8 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(0.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        form(_this__u8e3s4, stern(15.0, -15.0, 8.0, 3.4, 4), c(16761095), get_TINTE(), 1.5);
        form(_this__u8e3s4, stern(20.0, 6.0, 5.0, 2.2, 4), c(16761095), get_TINTE(), 1.2);
        form(_this__u8e3s4, stern(-2.0, -22.0, 4.5, 2.0, 4), c(16761095), get_TINTE(), 1.2);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_8);
        break;
      case 7:
        // Inline function 'lokal' call

        var alt_9 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(0.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        _this__u8e3s4.set_color_rdzxj6_k$(get_TINTE());
        _this__u8e3s4.stroke_1 = strich(2.0);
        _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-13.0, -24.0, 22.0, 26.0, 0.0, 180.0, 0));
        form(_this__u8e3s4, pfad([-15, -10, 11, -10, 7, 18, -11, 18]), c(14015718), get_TINTE(), 2.0);
        oval(_this__u8e3s4, -2, -10, 13, 4.5, c(9323693), get_TINTE(), 2.0);
        var tropfen = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
        tropfen.moveTo_ltzpwk_k$(19.0, -2.0);
        tropfen.quadTo_w4y8r6_k$(26.0, 9.0, 19.0, 12.0);
        tropfen.quadTo_w4y8r6_k$(12.0, 9.0, 19.0, -2.0);
        form(_this__u8e3s4, tropfen, c(9323693), get_TINTE(), 1.8);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_9);
        break;
      case 8:
        // Inline function 'lokal' call

        var alt_10 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(40.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(40.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        kasten(_this__u8e3s4, -9, -19, 18, 38, 5, c(6600182), get_TINTE(), 2.0);
        var alterAusschnitt = _this__u8e3s4.get_clip_wok5uh_k$();
        _this__u8e3s4.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(-9.0, -19.0, 18.0, 38.0, 10.0, 10.0));
        _this__u8e3s4.paint_1 = c(16027569);
        _this__u8e3s4.fill_miyyos_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(-9.0, 2.0, 18.0, 20.0, 0.0, 0.0));
        _this__u8e3s4.set_clip_sfio55_k$(alterAusschnitt);
        kasten(_this__u8e3s4, -9, -19, 18, 38, 5, null, get_TINTE(), 2.0);
        linie(_this__u8e3s4, -9, 2, 9, 2, get_TINTE(), 2.0);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_10);
        break;
      case 9:
        // Inline function 'lokal' call

        var alt_11 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(40.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(40.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        kasten(_this__u8e3s4, -2.5, -10, 5, 34, 2, c(6113948), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, -2.5, 14, 5, 10, 2, get_WEISS(), get_TINTE(), 2.0);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_11);
        // Inline function 'lokal' call

        var alt_12 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
        if (!(0.0 === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'werkzeugBild.<anonymous>' call

        form(_this__u8e3s4, stern(10.0, -13.0, 12.0, 5.2, 5), c(16761095), get_TINTE(), 2.0);
        form(_this__u8e3s4, stern(-12.0, -18.0, 4.5, 2.0, 4), c(16761095), get_TINTE(), 1.2);
        form(_this__u8e3s4, stern(22.0, 6.0, 4.0, 1.8, 4), c(16761095), get_TINTE(), 1.2);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_12);
        break;
    }
  }
  function schwanz(x1, y1, ax, ay, bx, by, x2, y2, dicke) {
    return strich(dicke).createStrokedShape_243y1u_k$(Double_7.new_fx_awt_geom_CubicCurve2D_Double_78i3yd_k$(x1, y1, ax, ay, bx, by, x2, y2));
  }
  function tier(_this__u8e3s4, nr, cx, cy, massstab, modus, augenZu) {
    massstab = massstab === VOID ? 1.0 : massstab;
    modus = modus === VOID ? 0 : modus;
    augenZu = augenZu === VOID ? false : augenZu;
    var w = modus === 2 ? null : get_WEISS();
    var t = modus === 1 ? null : get_TINTE();
    var det = !(modus === 1);
    var d = 2.2;
    var rosa = c(16027569);
    var auge = tier$lambda(augenZu, _this__u8e3s4);
    // Inline function 'lokal' call
    var alt = _this__u8e3s4.get_transform_px941v_k$();
    _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(massstab === 1.0)) {
      _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
    }
    // Inline function 'tier.<anonymous>' call
    switch (nr) {
      case 0:
        form(_this__u8e3s4, schwanz(10.0, 27.0, 30.0, 31.0, 36.0, 14.0, 27.0, 3.0, 8.0), w, t, d);
        oval(_this__u8e3s4, 0, 14, 15, 18, w, t, d);
        oval(_this__u8e3s4, -6, 30, 6, 4.2, w, t, d);
        oval(_this__u8e3s4, 6, 30, 6, 4.2, w, t, d);
        form(_this__u8e3s4, pfad([-17, -17, -15, -35, -4, -25]), w, t, d);
        form(_this__u8e3s4, pfad([17, -17, 15, -35, 4, -25]), w, t, d);
        oval(_this__u8e3s4, 0, -12, 19, 16, w, t, d);
        if (det) {
          auge(-7.0, -14.0, 2.4);
          auge(7.0, -14.0, 2.4);
          form(_this__u8e3s4, pfad([-2.5, -9, 2.5, -9, 0, -6]), rosa, get_TINTE(), 1.2);
          _this__u8e3s4.set_color_rdzxj6_k$(get_TINTE());
          _this__u8e3s4.stroke_1 = strich(1.4);
          _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-5.0, -8.0, 5.0, 4.5, 180.0, 180.0, 0));
          _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(0.0, -8.0, 5.0, 4.5, 180.0, 180.0, 0));
          linie(_this__u8e3s4, -9, -8, -25, -10, get_TINTE(), 1.3);
          linie(_this__u8e3s4, -9, -6, -25, -3, get_TINTE(), 1.3);
          linie(_this__u8e3s4, 9, -8, 25, -10, get_TINTE(), 1.3);
          linie(_this__u8e3s4, 9, -6, 25, -3, get_TINTE(), 1.3);
          linie(_this__u8e3s4, 0, 21, 0, 29, get_TINTE(), 1.4);
        }

        break;
      case 1:
        form(_this__u8e3s4, schwanz(11.0, 25.0, 24.0, 25.0, 32.0, 17.0, 30.0, 6.0, 6.5), w, t, d);
        oval(_this__u8e3s4, 0, 15, 15, 17, w, t, d);
        oval(_this__u8e3s4, -7, 30, 6.5, 4.2, w, t, d);
        oval(_this__u8e3s4, 7, 30, 6.5, 4.2, w, t, d);
        kasten(_this__u8e3s4, -10, 0, 20, 7, 3, w, t, d);
        oval(_this__u8e3s4, 0, -14, 17, 15, w, t, d);
        oval(_this__u8e3s4, -18, -11, 6.5, 13, w, t, d);
        oval(_this__u8e3s4, 18, -11, 6.5, 13, w, t, d);
        oval(_this__u8e3s4, 0, -8, 9, 7, w, t, 1.8);
        if (det) {
          auge(-7.0, -18.0, 2.4);
          auge(7.0, -18.0, 2.4);
          oval(_this__u8e3s4, 0, -11.5, 3.6, 2.6, get_TINTE());
          linie(_this__u8e3s4, 0, -9, 0, -5.5, get_TINTE(), 1.4);
          kreis(_this__u8e3s4, 0, 8, 2.4, c(16765503), get_TINTE(), 1.2);
          linie(_this__u8e3s4, 0, 22, 0, 29, get_TINTE(), 1.4);
        }

        break;
      case 2:
        form(_this__u8e3s4, pfad([-8, -12, 4, -25, 12, -11]), w, t, d);
        form(_this__u8e3s4, pfad([-4, 12, 4, 22, 9, 11]), w, t, d);
        form(_this__u8e3s4, pfad([13, 0, 32, -16, 32, 16]), w, t, d);
        oval(_this__u8e3s4, -5, 0, 24, 15, w, t, d);
        if (det) {
          auge(-17.0, -4.0, 2.6);
          _this__u8e3s4.set_color_rdzxj6_k$(get_TINTE());
          _this__u8e3s4.stroke_1 = strich(1.6);
          _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-12.0, -9.0, 10.0, 18.0, -70.0, 140.0, 0));
          _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-2.0, -8.0, 10.0, 16.0, -70.0, 140.0, 0));
          _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-27.0, 2.0, 7.0, 6.0, 200.0, 130.0, 0));
        }

        break;
      case 3:
        oval(_this__u8e3s4, -15, -9, 14, 12, w, t, d);
        oval(_this__u8e3s4, 15, -9, 14, 12, w, t, d);
        oval(_this__u8e3s4, -12, 12, 10, 10, w, t, d);
        oval(_this__u8e3s4, 12, 12, 10, 10, w, t, d);
        if (det) {
          kreis(_this__u8e3s4, -16, -9, 4, null, get_TINTE(), 1.4);
          kreis(_this__u8e3s4, 16, -9, 4, null, get_TINTE(), 1.4);
          oval(_this__u8e3s4, 0, 2, 3.4, 19, get_TINTE());
          linie(_this__u8e3s4, 0, -16, -8, -29, get_TINTE(), 1.8);
          linie(_this__u8e3s4, 0, -16, 8, -29, get_TINTE(), 1.8);
        }

        break;
      case 4:
        form(_this__u8e3s4, pfad([-18, 2, -34, -8, -31, 8]), w, t, d);
        if (det) {
          linie(_this__u8e3s4, -4, 20, -4, 29, get_TINTE(), 2.0);
          linie(_this__u8e3s4, 6, 20, 6, 29, get_TINTE(), 2.0);
        }

        oval(_this__u8e3s4, 0, 5, 22, 16, w, t, d);
        kreis(_this__u8e3s4, 16, -11, 11, w, t, d);
        if (det) {
          form(_this__u8e3s4, pfad([26, -15, 37, -10, 26, -6]), c(16635957), get_TINTE(), 1.8);
          auge(19.0, -13.0, 2.2);
          var fluegel = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
          fluegel.moveTo_ltzpwk_k$(-12.0, 2.0);
          fluegel.quadTo_w4y8r6_k$(-2.0, 19.0, 9.0, 3.0);
          form(_this__u8e3s4, fluegel, null, get_TINTE(), 1.8);
        }

        break;
      case 5:
        kreis(_this__u8e3s4, 15, 23, 5.5, w, t, d);
        oval(_this__u8e3s4, -7, -26, 5.5, 12, w, t, d);
        oval(_this__u8e3s4, 7, -26, 5.5, 12, w, t, d);
        oval(_this__u8e3s4, 0, 16, 15, 16, w, t, d);
        oval(_this__u8e3s4, -9, 30, 8.5, 4.5, w, t, d);
        oval(_this__u8e3s4, 9, 30, 8.5, 4.5, w, t, d);
        oval(_this__u8e3s4, 0, -6, 15, 13, w, t, d);
        if (det) {
          oval(_this__u8e3s4, -7, -26, 2, 7, null, get_TINTE(), 1.2);
          oval(_this__u8e3s4, 7, -26, 2, 7, null, get_TINTE(), 1.2);
          auge(-6.0, -9.0, 2.4);
          auge(6.0, -9.0, 2.4);
          form(_this__u8e3s4, pfad([-2.5, -4, 2.5, -4, 0, -1]), rosa, get_TINTE(), 1.2);
          linie(_this__u8e3s4, 0, -1, 0, 1.5, get_TINTE(), 1.3);
          kasten(_this__u8e3s4, -2.2, 1.5, 4.4, 3.6, 0.8, get_WEISS(), get_TINTE(), 1.2);
          linie(_this__u8e3s4, -8, -2, -22, -4, get_TINTE(), 1.2);
          linie(_this__u8e3s4, -8, 0, -22, 3, get_TINTE(), 1.2);
          linie(_this__u8e3s4, 8, -2, 22, -4, get_TINTE(), 1.2);
          linie(_this__u8e3s4, 8, 0, 22, 3, get_TINTE(), 1.2);
        }

        break;
      case 6:
        form(_this__u8e3s4, pfad([-26, 5, -35, 10, -26, 12]), w, t, d);
        oval(_this__u8e3s4, -17, 14, 7, 6, w, t, d);
        oval(_this__u8e3s4, 11, 14, 7, 6, w, t, d);
        kreis(_this__u8e3s4, 26, 3, 8.5, w, t, d);
        form(_this__u8e3s4, Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-28.0, -22.0, 50.0, 64.0, 0.0, 180.0, 1), w, t, d);
        if (det) {
          auge(29.0, 1.0, 2.0);
          linie(_this__u8e3s4, -12, -14, -8, 10, get_TINTE(), 1.6);
          linie(_this__u8e3s4, 6, -14, 3, 10, get_TINTE(), 1.6);
          linie(_this__u8e3s4, -22, -2, 16, -2, get_TINTE(), 1.6);
        }

        break;
      case 7:
        if (det) {
          // Inline function 'kotlin.intArrayOf' call
          var indexedObject = new Int32Array([-1, 1]);
          var inductionVariable = 0;
          var last = indexedObject.length;
          while (inductionVariable < last) {
            var s = indexedObject[inductionVariable];
            inductionVariable = inductionVariable + 1 | 0;
            linie(_this__u8e3s4, imul(s, 19), -5, imul(s, 30), -10, get_TINTE(), 1.8);
            linie(_this__u8e3s4, imul(s, 22), 6, imul(s, 33), 6, get_TINTE(), 1.8);
            linie(_this__u8e3s4, imul(s, 18), 16, imul(s, 28), 22, get_TINTE(), 1.8);
          }
          linie(_this__u8e3s4, -4, -24, -10, -32, get_TINTE(), 1.8);
          linie(_this__u8e3s4, 4, -24, 10, -32, get_TINTE(), 1.8);
          kreis(_this__u8e3s4, 0, -19, 9, get_TINTE());
        }

        kreis(_this__u8e3s4, 0, 5, 22, w, t, d);
        if (det) {
          linie(_this__u8e3s4, 0, -17, 0, 27, get_TINTE(), 1.8);
          var _iterator__ex2g4s = listOf_0([to(-10, -5), to(10, -5), to(-11, 11), to(11, 11)]).iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
            var x = _destruct__k2r9zo.component1_7eebsc_k$();
            var y = _destruct__k2r9zo.component2_7eebsb_k$();
            kreis(_this__u8e3s4, x, y, 3.6, get_TINTE());
          }
        }

        break;
    }
    _this__u8e3s4.set_transform_jqh5mt_k$(alt);
  }
  function figurUnten(_this__u8e3s4, art, nr, farbe) {
    switch (art) {
      case 1:
        form(_this__u8e3s4, Companion_instance_14.getScaleInstance_7foi4p_k$(32.0, 32.0).createTransformedShape_yts5ur_k$(formUmriss(nr)), farbe, null);
        break;
      case 2:
        tier(_this__u8e3s4, nr, 0, 0, 1.0, 1);
        break;
      case 3:
        sticker(_this__u8e3s4, nr, 0, 0, 1.0);
        break;
    }
  }
  function figurOben(_this__u8e3s4, art, nr, augenZu) {
    if (art === 1) {
      form(_this__u8e3s4, Companion_instance_14.getScaleInstance_7foi4p_k$(32.0, 32.0).createTransformedShape_yts5ur_k$(formUmriss(nr)), null, get_TINTE(), 2.0);
    } else if (art === 2) {
      tier(_this__u8e3s4, nr, 0, 0, 1.0, 2, augenZu);
    }
  }
  function musterStempel(_this__u8e3s4, nr, x, y, s, winkel, schritt) {
    var farbe = _this__u8e3s4.color_1;
    var grad = gradmass(winkel) + 90;
    switch (nr) {
      case 0:
        _this__u8e3s4.fill_miyyos_k$(herz(x, y, s * 0.85));
        break;
      case 1:
        _this__u8e3s4.fill_miyyos_k$(stern(x, y, s, s * 0.45));
        break;
      case 2:
        // Inline function 'lokal' call

        var massstab = s / 10;
        var alt = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(x), numberToDouble(y));
        if (!(grad === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(grad));
        }

        if (!(massstab === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
        }

        // Inline function 'musterStempel.<anonymous>' call

        oval(_this__u8e3s4, 0, 3.5, 5.6, 4.8, farbe);
        kreis(_this__u8e3s4, -6.6, -2.4, 2.4, farbe);
        kreis(_this__u8e3s4, -2.5, -6.6, 2.6, farbe);
        kreis(_this__u8e3s4, 2.5, -6.6, 2.6, farbe);
        kreis(_this__u8e3s4, 6.6, -2.4, 2.4, farbe);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt);
        break;
      case 3:
        // Inline function 'lokal' call

        var massstab_0 = s / 10;
        var alt_0 = _this__u8e3s4.get_transform_px941v_k$();
        _this__u8e3s4.translate_cys4vy_k$(numberToDouble(x), numberToDouble(y));
        if (!(grad === 0.0)) {
          _this__u8e3s4.rotate_9kbnph_k$(bogenmass(grad));
        }

        if (!(massstab_0 === 1.0)) {
          _this__u8e3s4.scale_sr20cm_k$(massstab_0, massstab_0);
        }

        // Inline function 'musterStempel.<anonymous>' call

        var seite = (schritt % 2 | 0) === 0 ? -1.0 : 1.0;
        _this__u8e3s4.translate_cys4vy_k$(seite * 5.5, 0.0);
        _this__u8e3s4.scale_sr20cm_k$(seite, 1.0);
        oval(_this__u8e3s4, 0, -0.5, 4.8, 4.6, farbe);
        oval(_this__u8e3s4, -0.7, 5.4, 3.3, 4.6, farbe);
        kreis(_this__u8e3s4, 3.7, -6.8, 2.0, farbe);
        kreis(_this__u8e3s4, 1.0, -8.3, 1.6, farbe);
        kreis(_this__u8e3s4, -1.3, -8.3, 1.4, farbe);
        kreis(_this__u8e3s4, -3.3, -7.5, 1.25, farbe);
        kreis(_this__u8e3s4, -4.8, -6.0, 1.1, farbe);
        _this__u8e3s4.set_transform_jqh5mt_k$(alt_0);
        break;
      case 4:
        var inductionVariable = 0;
        if (inductionVariable < 5)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a = 2 * 3.141592653589793 * i / 5 - 3.141592653589793 / 2;
            var tmp = s * 0.55;
            // Inline function 'kotlin.math.cos' call
            var tmp_0 = x + tmp * Math.cos(a);
            var tmp_1 = s * 0.55;
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$1 = Math.sin(a);
            kreis(_this__u8e3s4, tmp_0, y + tmp_1 * tmp$ret$1, s * 0.42, farbe);
          }
           while (inductionVariable < 5);
        kreis(_this__u8e3s4, x, y, s * 0.3, c(16774064));
        break;
      default:
        kreis(_this__u8e3s4, x, y, s * 0.6, farbe);
        break;
    }
    _this__u8e3s4.set_color_rdzxj6_k$(farbe);
  }
  function formUmriss(nr) {
    var tmp;
    switch (nr) {
      case 0:
        tmp = Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(-1.0, -1.0, 2.0, 2.0);
        break;
      case 1:
        tmp = Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(-0.9, -0.9, 1.8, 1.8, 0.3, 0.3);
        break;
      case 2:
        tmp = pfad([0, -0.95, 1, 0.85, -1, 0.85]);
        break;
      case 3:
        tmp = stern(0.0, 0.05, 1.05, 0.46);
        break;
      case 4:
        tmp = herz(0.0, 0.05, 0.9);
        break;
      case 5:
        tmp = pfad([0, -1, 0.78, 0, 0, 1, -0.78, 0]);
        break;
      case 6:
        // Inline function 'kotlin.apply' call

        var this_0 = Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(-1.0, -1.0, 2.0, 2.0));
        // Inline function 'formUmriss.<anonymous>' call

        this_0.subtract_u8x9yr_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(-0.3, -1.1, 1.9, 1.9)));
        tmp = this_0;
        break;
      default:
        tmp = wolkenForm(1.0);
        break;
    }
    return tmp;
  }
  function sticker(_this__u8e3s4, nr, cx, cy, massstab) {
    massstab = massstab === VOID ? 1.0 : massstab;
    var alt = _this__u8e3s4.get_transform_px941v_k$();
    _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(massstab === 1.0)) {
      _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
    }
    // Inline function 'sticker.<anonymous>' call
    var d = 2.4;
    switch (nr) {
      case 0:
        var inductionVariable = 0;
        if (inductionVariable < 10)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a = 2 * 3.141592653589793 * i / 10;
            // Inline function 'kotlin.math.cos' call
            var tmp = 23 * Math.cos(a);
            // Inline function 'kotlin.math.sin' call
            var tmp_0 = 23 * Math.sin(a);
            // Inline function 'kotlin.math.cos' call
            var tmp_1 = 30 * Math.cos(a);
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$3 = Math.sin(a);
            linie(_this__u8e3s4, tmp, tmp_0, tmp_1, 30 * tmp$ret$3, c(16757504), 4.0);
          }
           while (inductionVariable < 10);
        kreis(_this__u8e3s4, 0, 0, 19, c(16767053), get_TINTE(), d);
        kreis(_this__u8e3s4, -7, -3, 2.4, get_TINTE());
        kreis(_this__u8e3s4, 7, -3, 2.4, get_TINTE());
        form(_this__u8e3s4, Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-8.0, -5.0, 16.0, 15.0, 200.0, 140.0, 0), null, get_TINTE(), 2.0);
        break;
      case 1:
        form(_this__u8e3s4, wolkenForm(30.0), get_WEISS(), get_TINTE(), d);
        break;
      case 2:
        linie(_this__u8e3s4, 0, 4, 0, 30, c(3046706), 4.5);
        oval(_this__u8e3s4, -8, 21, 8, 4, c(4431943), get_TINTE(), 1.6);
        oval(_this__u8e3s4, 8, 16, 8, 4, c(4431943), get_TINTE(), 1.6);
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 5)
          do {
            var i_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a_0 = 2 * 3.141592653589793 * i_0 / 5 - 3.141592653589793 / 2;
            // Inline function 'kotlin.math.cos' call
            var tmp_2 = 13 * Math.cos(a_0);
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$5 = Math.sin(a_0);
            kreis(_this__u8e3s4, tmp_2, -9 + 13 * tmp$ret$5, 9, c(15753874), get_TINTE(), 1.8);
          }
           while (inductionVariable_0 < 5);
        kreis(_this__u8e3s4, 0, -9, 7, c(16765503), get_TINTE(), 1.8);
        break;
      case 3:
        kasten(_this__u8e3s4, -5, 6, 10, 25, 2, c(9268835), get_TINTE(), d);
        var krone = Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(-24.0, -14.0, 28.0, 28.0));
        krone.add_q9nwww_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(-4.0, -14.0, 28.0, 28.0)));
        krone.add_q9nwww_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(-15.0, -31.0, 30.0, 30.0)));
        form(_this__u8e3s4, krone, c(4431943), get_TINTE(), d);
        break;
      case 4:
        kasten(_this__u8e3s4, -20, -4, 40, 33, 2, c(16769202), get_TINTE(), d);
        form(_this__u8e3s4, pfad([-27, -4, 0, -29, 27, -4]), c(15022389), get_TINTE(), d);
        kasten(_this__u8e3s4, -5, 11, 11, 18, 1, c(9268835), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, 9, 3, 8, 8, 1, c(8508666), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, -17, 3, 8, 8, 1, c(8508666), get_TINTE(), 2.0);
        break;
      case 5:
        form(_this__u8e3s4, herz(0.0, 2.0, 26.0), c(15022389), get_TINTE(), d);
        break;
      case 6:
        form(_this__u8e3s4, stern(0.0, 1.0, 30.0, 13.5), c(16761095), get_TINTE(), d);
        kreis(_this__u8e3s4, -5, 0, 2.2, get_TINTE());
        kreis(_this__u8e3s4, 5, 0, 2.2, get_TINTE());
        form(_this__u8e3s4, Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-5.0, 0.0, 10.0, 9.0, 200.0, 140.0, 0), null, get_TINTE(), 1.8);
        break;
      case 7:
        var iterator = get_REGENBOGEN().iterator_jk1svi_k$();
        var index = 0;
        while (iterator.hasNext_bitz1p_k$()) {
          var i_1 = index;
          index = index + 1 | 0;
          var f = iterator.next_20eer_k$();
          var r = 27.0 - i_1 * 3.6;
          _this__u8e3s4.set_color_rdzxj6_k$(f);
          _this__u8e3s4.stroke_1 = strich(3.9);
          _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-r, 12 - r, r * 2, r * 2, 0.0, 180.0, 0));
        }

        form(_this__u8e3s4, wolkenForm(11.0).createTransformedArea_qcgt42_k$(Companion_instance_14.getTranslateInstance_5kljnx_k$(-19.0, 14.0)), get_WEISS(), get_TINTE(), 1.6);
        form(_this__u8e3s4, wolkenForm(11.0).createTransformedArea_qcgt42_k$(Companion_instance_14.getTranslateInstance_5kljnx_k$(19.0, 14.0)), get_WEISS(), get_TINTE(), 1.6);
        break;
      case 8:
        form(_this__u8e3s4, pfad([-24, 14, -27, -12, -12, 2, 0, -19, 12, 2, 27, -12, 24, 14]), c(16761095), get_TINTE(), d);
        kasten(_this__u8e3s4, -24, 14, 48, 9, 2, c(16752640), get_TINTE(), d);
        kreis(_this__u8e3s4, -27, -13, 3.6, c(15022389), get_TINTE(), 1.4);
        kreis(_this__u8e3s4, 0, -20, 3.6, c(2001125), get_TINTE(), 1.4);
        kreis(_this__u8e3s4, 27, -13, 3.6, c(4431943), get_TINTE(), 1.4);
        kreis(_this__u8e3s4, -12, 18.5, 2.2, c(15022389));
        kreis(_this__u8e3s4, 0, 18.5, 2.2, c(2001125));
        kreis(_this__u8e3s4, 12, 18.5, 2.2, c(4431943));
        break;
      case 9:
        form(_this__u8e3s4, pfad([-6, 13, 0, 31, 6, 13]), c(16750592), get_TINTE(), 1.8);
        form(_this__u8e3s4, pfad([-9, 0, -21, 18, -9, 13]), c(15022389), get_TINTE(), d);
        form(_this__u8e3s4, pfad([9, 0, 21, 18, 9, 13]), c(15022389), get_TINTE(), d);
        var rumpf = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
        rumpf.moveTo_ltzpwk_k$(0.0, -31.0);
        rumpf.quadTo_w4y8r6_k$(15.0, -12.0, 10.0, 13.0);
        rumpf.lineTo_a1jkg1_k$(-10.0, 13.0);
        rumpf.quadTo_w4y8r6_k$(-15.0, -12.0, 0.0, -31.0);
        form(_this__u8e3s4, rumpf, c(15527921), get_TINTE(), d);
        kreis(_this__u8e3s4, 0, -9, 5.5, c(5227511), get_TINTE(), 1.8);
        break;
      case 10:
        var schnur = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
        schnur.moveTo_ltzpwk_k$(0.0, 16.0);
        schnur.quadTo_w4y8r6_k$(8.0, 23.0, 0.0, 31.0);
        form(_this__u8e3s4, schnur, null, get_TINTE(), 1.6);
        oval(_this__u8e3s4, 0, -9, 17, 21, c(15022389), get_TINTE(), d);
        form(_this__u8e3s4, pfad([-3.5, 12, 3.5, 12, 0, 17]), c(15022389), get_TINTE(), 1.6);
        oval(_this__u8e3s4, -6, -17, 3, 5.5, c(16777215, 170));
        break;
      case 11:
        form(_this__u8e3s4, pfad([-12, 2, 12, 2, 0, 31]), c(14722136), get_TINTE(), d);
        kreis(_this__u8e3s4, -7.5, -5, 10.5, c(16027569), get_TINTE(), d);
        kreis(_this__u8e3s4, 7.5, -5, 10.5, c(16774064), get_TINTE(), d);
        kreis(_this__u8e3s4, 0, -17, 10.5, c(9268835), get_TINTE(), d);
        break;
      case 12:
        form(_this__u8e3s4, pfad([-17, -2, -11, -16, 11, -16, 19, -2]), c(8508666), get_TINTE(), d);
        kasten(_this__u8e3s4, -29, -2, 58, 17, 6, c(15022389), get_TINTE(), d);
        kreis(_this__u8e3s4, -15, 16, 7.5, get_TINTE());
        kreis(_this__u8e3s4, 15, 16, 7.5, get_TINTE());
        kreis(_this__u8e3s4, -15, 16, 3, c(13621468));
        kreis(_this__u8e3s4, 15, 16, 3, c(13621468));
        kreis(_this__u8e3s4, 25, 3, 2.4, c(16774557), get_TINTE(), 1.2);
        break;
      case 13:
        _this__u8e3s4.set_color_rdzxj6_k$(get_TINTE());
        _this__u8e3s4.stroke_1 = strich(d);
        _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-25.0, -22.0, 16.0, 18.0, 90.0, 180.0, 0));
        _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(9.0, -22.0, 16.0, 18.0, 270.0, 180.0, 0));
        var kelch = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
        kelch.moveTo_ltzpwk_k$(-15.0, -26.0);
        kelch.lineTo_a1jkg1_k$(15.0, -26.0);
        kelch.quadTo_w4y8r6_k$(15.0, 0.0, 4.0, 4.0);
        kelch.lineTo_a1jkg1_k$(-4.0, 4.0);
        kelch.quadTo_w4y8r6_k$(-15.0, 0.0, -15.0, -26.0);
        form(_this__u8e3s4, kelch, c(16761095), get_TINTE(), d);
        kasten(_this__u8e3s4, -3.5, 4, 7, 11, 1, c(16752640), get_TINTE(), d);
        kasten(_this__u8e3s4, -13, 15, 26, 8, 2, c(16752640), get_TINTE(), d);
        form(_this__u8e3s4, stern(0.0, -13.0, 7.0, 3.0), get_WEISS(), null);
        break;
      case 14:
        form(_this__u8e3s4, pfad([-23, -8, -12, -22, 12, -22, 23, -8, 0, 27]), c(5227511), get_TINTE(), d);
        form(_this__u8e3s4, pfad([-12, -22, -6, -8, 0, -22, 6, -8, 12, -22], false), null, get_TINTE(), 1.4);
        linie(_this__u8e3s4, -23, -8, 23, -8, get_TINTE(), 1.4);
        linie(_this__u8e3s4, -6, -8, 0, 27, get_TINTE(), 1.4);
        linie(_this__u8e3s4, 6, -8, 0, 27, get_TINTE(), 1.4);
        break;
      case 15:
        kasten(_this__u8e3s4, -22, -6, 44, 31, 3, c(11766015), get_TINTE(), d);
        kasten(_this__u8e3s4, -4.5, -6, 9, 31, 0, c(16765503), get_TINTE(), 1.6);
        kasten(_this__u8e3s4, -25, -15, 50, 10, 3, c(9795021), get_TINTE(), d);
        kasten(_this__u8e3s4, -4.5, -15, 9, 10, 0, c(16765503), get_TINTE(), 1.6);
        oval(_this__u8e3s4, -8, -21, 8, 5, c(16765503), get_TINTE(), 1.8);
        oval(_this__u8e3s4, 8, -21, 8, 5, c(16765503), get_TINTE(), 1.8);
        break;
    }
    _this__u8e3s4.set_transform_jqh5mt_k$(alt);
    return Unit_instance;
  }
  function weltSonne(_this__u8e3s4, x, y, farbe, strahl) {
    var inductionVariable = 0;
    if (inductionVariable < 12)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = 2 * 3.141592653589793 * i / 12;
        // Inline function 'kotlin.math.cos' call
        var tmp = x + 70 * Math.cos(a);
        // Inline function 'kotlin.math.sin' call
        var tmp_0 = y + 70 * Math.sin(a);
        // Inline function 'kotlin.math.cos' call
        var tmp_1 = x + 92 * Math.cos(a);
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        linie(_this__u8e3s4, tmp, tmp_0, tmp_1, y + 92 * tmp$ret$3, strahl, 7.0);
      }
       while (inductionVariable < 12);
    kreis(_this__u8e3s4, x, y, 56, farbe);
  }
  function weltWolke(_this__u8e3s4, x, y) {
    form(_this__u8e3s4, wolkenForm(74.0).createTransformedArea_qcgt42_k$(Companion_instance_14.getTranslateInstance_5kljnx_k$(x, y)), get_WEISS(), null);
  }
  function sterne(_this__u8e3s4, keim, anzahl, bisY) {
    var z = Random_0(keim);
    var inductionVariable = 0;
    if (inductionVariable < anzahl)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        kreis(_this__u8e3s4, z.nextInt_kn2qxo_k$(1116), z.nextInt_kn2qxo_k$(bisY), 1.6 + z.nextDouble_s2xvfg_k$() * 2.4, (i % 3 | 0) === 0 ? c(16769154) : get_WEISS());
      }
       while (inductionVariable < anzahl);
  }
  function tanne(_this__u8e3s4, x, y, s) {
    kasten(_this__u8e3s4, x - 7 * s, y + 60 * s, 14 * s, 30 * s, 2, c(7951688));
    var inductionVariable = 0;
    if (inductionVariable < 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var b = (26 + imul(i, 12) | 0) * s;
        var oben = y - 40 * s + imul(i, 30) * s;
        form(_this__u8e3s4, pfad([x, oben, x + b, oben + 44 * s, x - b, oben + 44 * s]), c(3046706), null);
      }
       while (inductionVariable < 3);
  }
  function kaktus(_this__u8e3s4, x, y, s) {
    var gruen = c(5025616);
    kasten(_this__u8e3s4, x - 16 * s, y - 80 * s, 32 * s, 150 * s, 16 * s, gruen);
    kasten(_this__u8e3s4, x - 52 * s, y - 30 * s, 22 * s, 60 * s, 11 * s, gruen);
    kasten(_this__u8e3s4, x - 52 * s, y + 10 * s, 50 * s, 22 * s, 11 * s, gruen);
    kasten(_this__u8e3s4, x + 30 * s, y - 50 * s, 22 * s, 62 * s, 11 * s, gruen);
    kasten(_this__u8e3s4, x + 2 * s, y - 10 * s, 50 * s, 22 * s, 11 * s, gruen);
  }
  function welt(_this__u8e3s4, nr) {
    var b = 1116;
    var h = 700;
    switch (nr) {
      case 0:
        welt$flaeche(_this__u8e3s4, b, h, get_WEISS());
        break;
      case 1:
        welt$flaeche(_this__u8e3s4, b, h, c(13626367));
        weltSonne(_this__u8e3s4, 1004.0, 96.0, c(16767053), c(16763196));
        weltWolke(_this__u8e3s4, 210.0, 110.0);
        weltWolke(_this__u8e3s4, 640.0, 80.0);
        oval(_this__u8e3s4, 268, 750, 640, 300, c(10869894));
        oval(_this__u8e3s4, 848, 800, 600, 320, c(8176732));
        break;
      case 2:
        welt$flaeche(_this__u8e3s4, b, h, c(13626367));
        weltSonne(_this__u8e3s4, 150.0, 110.0, c(16767053), c(16763196));
        weltWolke(_this__u8e3s4, 720.0, 96.0);
        form(_this__u8e3s4, pfad([836, 196, 836, 318, 912, 318]), get_WEISS(), get_TINTE(), 3.0);
        linie(_this__u8e3s4, 828, 190, 828, 336, c(7162945), 6.0);
        form(_this__u8e3s4, pfad([752, 330, 912, 330, 880, 380, 784, 380]), c(9268835), null);
        _this__u8e3s4.set_color_rdzxj6_k$(c(5223400));
        _this__u8e3s4.fillRect_j7kpmf_k$(0, 362, b, h - 362 | 0);
        var x = 0;
        while (x <= b) {
          kreis(_this__u8e3s4, x, 366, 26, c(5223400));
          x = x + 46 | 0;
        }

        oval(_this__u8e3s4, 330, 760, 720, 170, c(16179108));
        break;
      case 3:
        welt$flaeche(_this__u8e3s4, b, h, c(1776459));
        sterne(_this__u8e3s4, new Long(3, 0), 90, 700);
        kreis(_this__u8e3s4, 250, 210, 72, c(16747109));
        oval(_this__u8e3s4, 250, 210, 122, 22, null, c(16765312), 9.0);
        kreis(_this__u8e3s4, 900, 150, 62, c(15527921));
        kreis(_this__u8e3s4, 880, 134, 13, c(13621468));
        kreis(_this__u8e3s4, 922, 172, 9, c(13621468));
        kreis(_this__u8e3s4, 898, 186, 6, c(13621468));
        kreis(_this__u8e3s4, 800, 470, 36, c(8445674));
        oval(_this__u8e3s4, 558, 830, 760, 200, c(7964363));
        break;
      case 4:
        welt$flaeche(_this__u8e3s4, b, h, c(13887991));
        var z = Random_1(5);
        var inductionVariable = 0;
        if (inductionVariable < 70)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            kreis(_this__u8e3s4, z.nextInt_kn2qxo_k$(b), z.nextInt_kn2qxo_k$(430), 3.0 + z.nextDouble_s2xvfg_k$() * 2.5, get_WEISS());
          }
           while (inductionVariable < 70);
        tanne(_this__u8e3s4, 170.0, 380.0, 1.3);
        tanne(_this__u8e3s4, 960.0, 400.0, 1.1);
        tanne(_this__u8e3s4, 1050.0, 440.0, 0.8);
        oval(_this__u8e3s4, 250, 770, 640, 290, c(15923453));
        oval(_this__u8e3s4, 880, 810, 600, 310, get_WEISS());
        break;
      case 5:
        welt$flaeche(_this__u8e3s4, b, h, c(16771002));
        weltSonne(_this__u8e3s4, 900.0, 120.0, c(16758605), c(16754470));
        oval(_this__u8e3s4, 250, 790, 660, 300, c(15908984));
        kaktus(_this__u8e3s4, 250.0, 470.0, 1.0);
        oval(_this__u8e3s4, 880, 840, 620, 320, c(15050844));
        kaktus(_this__u8e3s4, 870.0, 500.0, 0.75);
        break;
      case 6:
        welt$flaeche(_this__u8e3s4, b, h, c(2503007));
        sterne(_this__u8e3s4, new Long(11, 0), 70, 460);
        kreis(_this__u8e3s4, 930, 130, 58, c(16769154));
        kreis(_this__u8e3s4, 956, 112, 50, c(2503007));
        oval(_this__u8e3s4, 268, 770, 640, 300, c(3107669));
        oval(_this__u8e3s4, 848, 820, 600, 320, c(4164200));
        break;
      case 7:
        welt$flaeche(_this__u8e3s4, b, h, c(8377330));
        _this__u8e3s4.set_color_rdzxj6_k$(c(11921656));
        _this__u8e3s4.fillRect_j7kpmf_k$(0, 0, b, 70);
        var x_0 = 0;
        while (x_0 <= b) {
          kreis(_this__u8e3s4, x_0, 70, 30, c(11921656));
          x_0 = x_0 + 52 | 0;
        }

        var _iterator__ex2g4s = listOf_0([to(120, 260), to(190, 180), to(940, 300), to(1010, 200)]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
          var sx = _destruct__k2r9zo.component1_7eebsc_k$();
          var sh = _destruct__k2r9zo.component2_7eebsb_k$();
          var p = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
          p.moveTo_ltzpwk_k$(sx, 690.0);
          var y = 690.0;
          var links = true;
          while (y > 690.0 - sh) {
            p.quadTo_w4y8r6_k$(sx + (links ? -34.0 : 34.0), y - 30, sx, y - 60);
            y = y - 60;
            links = !links;
          }
          _this__u8e3s4.set_color_rdzxj6_k$(c(3055211));
          _this__u8e3s4.stroke_1 = strich(18.0);
          _this__u8e3s4.draw_3xuw63_k$(p);
        }

        oval(_this__u8e3s4, 558, 770, 820, 160, c(16179108));
        var _iterator__ex2g4s_0 = listOf_0([new Triple(300, 420, 16), new Triple(326, 350, 10), new Triple(310, 290, 7), new Triple(760, 300, 14), new Triple(782, 230, 9), new Triple(520, 180, 11)]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
          var _destruct__k2r9zo_0 = _iterator__ex2g4s_0.next_20eer_k$();
          var bx = _destruct__k2r9zo_0.component1_7eebsc_k$();
          var by = _destruct__k2r9zo_0.component2_7eebsb_k$();
          var br = _destruct__k2r9zo_0.component3_7eebsa_k$();
          kreis(_this__u8e3s4, bx, by, br, null, get_WEISS(), 3.5);
        }

        break;
    }
  }
  function kleks(_this__u8e3s4, cx, cy, mundAuf, massstab) {
    massstab = massstab === VOID ? 1.0 : massstab;
    var alt = _this__u8e3s4.get_transform_px941v_k$();
    _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(massstab === 1.0)) {
      _this__u8e3s4.scale_sr20cm_k$(massstab, massstab);
    }
    // Inline function 'kleks.<anonymous>' call
    var klecks = Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(-38.0, -36.0, 76.0, 72.0));
    var _iterator__ex2g4s = listOf_0([new Triple(-30.0, -24.0, 16.0), new Triple(27.0, -27.0, 15.0), new Triple(36.0, 8.0, 13.0), new Triple(-35.0, 14.0, 14.0), new Triple(2.0, 33.0, 15.0), new Triple(-4.0, -37.0, 12.0), new Triple(26.0, 30.0, 10.0)]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
      var bx = _destruct__k2r9zo.component1_7eebsc_k$();
      var by = _destruct__k2r9zo.component2_7eebsb_k$();
      var br = _destruct__k2r9zo.component3_7eebsa_k$();
      klecks.add_q9nwww_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(bx - br, by - br, br * 2, br * 2)));
    }
    form(_this__u8e3s4, klecks, new GradientPaint(-40.0, -40.0, c(3068356), 40.0, 44.0, c(7097842)), get_TINTE(), 3.0);
    oval(_this__u8e3s4, -13, -8, 9.5, 11.5, get_WEISS(), get_TINTE(), 2.0);
    oval(_this__u8e3s4, 13, -8, 9.5, 11.5, get_WEISS(), get_TINTE(), 2.0);
    kreis(_this__u8e3s4, -15, -6, 4.6, get_TINTE());
    kreis(_this__u8e3s4, 11, -6, 4.6, get_TINTE());
    oval(_this__u8e3s4, -24, 9, 6, 3.6, c(16748465, 200));
    oval(_this__u8e3s4, 24, 9, 6, 3.6, c(16748465, 200));
    if (mundAuf) {
      oval(_this__u8e3s4, 0, 13, 9, 8, c(3874654), get_TINTE(), 2.0);
    } else {
      form(_this__u8e3s4, Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-11.0, 2.0, 22.0, 20.0, 190.0, 160.0, 1), c(3874654), get_TINTE(), 2.0);
    }
    _this__u8e3s4.set_transform_jqh5mt_k$(alt);
    return Unit_instance;
  }
  function logo(_this__u8e3s4, x, y, s) {
    s = s === VOID ? 1.0 : s;
    var alt = _this__u8e3s4.get_transform_px941v_k$();
    _this__u8e3s4.translate_cys4vy_k$(numberToDouble(x), numberToDouble(y));
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(s === 1.0)) {
      _this__u8e3s4.scale_sr20cm_k$(s, s);
    }
    // Inline function 'logo.<anonymous>' call
    kreis(_this__u8e3s4, 0, -9, 15, c(16734815));
    kreis(_this__u8e3s4, 18, 1, 15, c(16765503));
    kreis(_this__u8e3s4, -2, 9, 13, c(4054167));
    kreis(_this__u8e3s4, 0, -9, 15, null, get_WEISS(), 2.0);
    kreis(_this__u8e3s4, 18, 1, 15, null, get_WEISS(), 2.0);
    kreis(_this__u8e3s4, -2, 9, 13, null, get_WEISS(), 2.0);
    _this__u8e3s4.set_transform_jqh5mt_k$(alt);
    return Unit_instance;
  }
  function spiegelBild(_this__u8e3s4, modus, cx, cy, farbe) {
    var alt = _this__u8e3s4.get_transform_px941v_k$();
    _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(1.0 === 1.0)) {
      _this__u8e3s4.scale_sr20cm_k$(1.0, 1.0);
    }
    // Inline function 'spiegelBild.<anonymous>' call
    if (modus === 2) {
      var inductionVariable = 0;
      if (inductionVariable < 6)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var a = 3.141592653589793 * i / 3;
          // Inline function 'kotlin.math.cos' call
          var x = a - 0.3;
          var tmp = 12 * Math.cos(x);
          // Inline function 'kotlin.math.sin' call
          var x_0 = a - 0.3;
          var tmp_0 = 12 * Math.sin(x_0);
          // Inline function 'kotlin.math.cos' call
          var x_1 = a + 0.3;
          var tmp_1 = 12 * Math.cos(x_1);
          // Inline function 'kotlin.math.sin' call
          var x_2 = a + 0.3;
          var tmp$ret$3 = Math.sin(x_2);
          form(_this__u8e3s4, pfad([0, 0, tmp, tmp_0, tmp_1, 12 * tmp$ret$3]), get_REGENBOGEN().get_c1px32_k$(i), farbe, 1.2);
        }
         while (inductionVariable < 6);
    } else {
      form(_this__u8e3s4, pfad([-4, -9, -4, 9, -13, 0]), modus === 1 ? c(16734815) : null, farbe, 2.0);
      form(_this__u8e3s4, pfad([4, -9, 4, 9, 13, 0]), modus === 1 ? c(5227511) : null, farbe, 2.0);
      // Inline function 'kotlin.intArrayOf' call
      var indexedObject = new Int32Array([-10, -3, 4]);
      var inductionVariable_0 = 0;
      var last = indexedObject.length;
      while (inductionVariable_0 < last) {
        var y = indexedObject[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        linie(_this__u8e3s4, 0, y, 0, y + 4 | 0, farbe, 2.0);
      }
    }
    _this__u8e3s4.set_transform_jqh5mt_k$(alt);
    return Unit_instance;
  }
  function leistenBild(_this__u8e3s4, nr, cx, cy, farbe) {
    var alt = _this__u8e3s4.get_transform_px941v_k$();
    _this__u8e3s4.translate_cys4vy_k$(numberToDouble(cx), numberToDouble(cy));
    if (!(0.0 === 0.0)) {
      _this__u8e3s4.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(1.0 === 1.0)) {
      _this__u8e3s4.scale_sr20cm_k$(1.0, 1.0);
    }
    // Inline function 'leistenBild.<anonymous>' call
    _this__u8e3s4.set_color_rdzxj6_k$(farbe);
    _this__u8e3s4.stroke_1 = strich(2.4);
    switch (nr) {
      case 0:
        kasten(_this__u8e3s4, -8, -11, 16, 22, 3, null, farbe, 2.4);
        linie(_this__u8e3s4, -4, 0, 4, 0, farbe, 2.4);
        linie(_this__u8e3s4, 0, -4, 0, 4, farbe, 2.4);
        break;
      case 1:
        kasten(_this__u8e3s4, -11, -9, 22, 18, 3, null, farbe, 2.4);
        form(_this__u8e3s4, pfad([-8, 6, -2, -2, 2, 3, 5, 0, 8, 6], false), null, farbe, 2.0);
        kreis(_this__u8e3s4, 5, -4, 1.8, farbe);
        break;
      case 2:
        linie(_this__u8e3s4, 0, -11, 0, 3, farbe, 2.6);
        form(_this__u8e3s4, pfad([-6, -3, 0, 4, 6, -3], false), null, farbe, 2.6);
        form(_this__u8e3s4, pfad([-10, 3, -10, 10, 10, 10, 10, 3], false), null, farbe, 2.6);
        break;
      case 3:
      case 4:
        var s = nr === 3 ? 1.0 : -1.0;
        _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-9.0, -7.0, 18.0, 16.0, nr === 3 ? -60.0 : 240.0, nr === 3 ? 220.0 : -220.0, 0));
        form(_this__u8e3s4, pfad([-13 * s, -8, -9 * s, 1, -3 * s, -5]), farbe, farbe, 1.5);
        break;
      case 5:
        kasten(_this__u8e3s4, -6, -11, 12, 7, 1, null, farbe, 2.2);
        kasten(_this__u8e3s4, -11, -4, 22, 11, 3, null, farbe, 2.4);
        kasten(_this__u8e3s4, -6, 3, 12, 8, 1, get_WEISS(), farbe, 2.2);
        break;
      case 6:
      case 8:
        form(_this__u8e3s4, pfad([-10, -4, -5, -4, 1, -10, 1, 10, -5, 4, -10, 4]), farbe, farbe, 1.5);
        if (nr === 6) {
          _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-3.0, -5.0, 8.0, 10.0, -55.0, 110.0, 0));
          _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-4.0, -9.0, 15.0, 18.0, -55.0, 110.0, 0));
        } else {
          linie(_this__u8e3s4, 5, -5, 13, 5, farbe, 2.4);
          linie(_this__u8e3s4, 13, -5, 5, 5, farbe, 2.4);
        }

        break;
      case 7:
        _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-6.0, -12.0, 12.0, 14.0, 0.0, 180.0, 0));
        kasten(_this__u8e3s4, -9, -4, 18, 14, 3, farbe, farbe, 1.5);
        break;
      case 9:
        kasten(_this__u8e3s4, -10, -10, 20, 20, 5, null, farbe, 2.4);
        kreis(_this__u8e3s4, -4.5, -4.5, 1.9, farbe);
        kreis(_this__u8e3s4, 4.5, 4.5, 1.9, farbe);
        kreis(_this__u8e3s4, 0, 0, 1.9, farbe);
        kreis(_this__u8e3s4, 4.5, -4.5, 1.9, farbe);
        kreis(_this__u8e3s4, -4.5, 4.5, 1.9, farbe);
        break;
      case 10:
        form(_this__u8e3s4, pfad([-10, 10, -8, 3, 5, -10, 10, -5, -3, 8]), null, farbe, 2.4);
        linie(_this__u8e3s4, 2, -7, 7, -2, farbe, 2.2);
        break;
    }
    _this__u8e3s4.set_transform_jqh5mt_k$(alt);
    return Unit_instance;
  }
  function welt$flaeche($this_welt, b, h, f) {
    $this_welt.set_color_rdzxj6_k$(f);
    $this_welt.fillRect_j7kpmf_k$(0, 0, b, h);
  }
  function tier$lambda($augenZu, $this_tier) {
    return (x, y, r) => {
      var tmp;
      if ($augenZu) {
        linie($this_tier, x - r, y, x + r, y, get_TINTE(), 1.6);
        tmp = Unit_instance;
      } else {
        kreis($this_tier, x, y, r, get_TINTE());
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function bonBild(b, gross) {
    var p = pixelLesen(b);
    var qb = b.width_1;
    var qh = b.height_1;
    var w = 576;
    var h = gross ? roundToInt(w * qb / qh) : roundToInt(w * qh / qb);
    var tmp = 0;
    var tmp_0 = new Float32Array(256);
    while (tmp < 256) {
      var tmp_1 = tmp;
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_0 = tmp_1 - 56 | 0;
      // Inline function 'kotlin.math.pow' call
      var this_0 = Math.max(0, b_0) / 199.0;
      tmp_0[tmp_1] = 255 * Math.pow(this_0, 0.72);
      tmp = tmp + 1 | 0;
    }
    var hell = tmp_0;
    var grau = new Float32Array(imul(w, h));
    var inductionVariable = 0;
    if (inductionVariable < h)
      do {
        var y = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < w)
          do {
            var x = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var x0;
            var x1;
            var y0;
            var y1;
            if (gross) {
              x0 = imul(y, qb) / h | 0;
              var tmp4 = x0 + 1 | 0;
              // Inline function 'kotlin.comparisons.maxOf' call
              var b_1 = imul(y + 1 | 0, qb) / h | 0;
              x1 = Math.max(tmp4, b_1);
              y0 = imul((w - 1 | 0) - x | 0, qh) / w | 0;
              var tmp6 = y0 + 1 | 0;
              // Inline function 'kotlin.comparisons.maxOf' call
              var b_2 = imul(w - x | 0, qh) / w | 0;
              y1 = Math.max(tmp6, b_2);
            } else {
              x0 = imul(x, qb) / w | 0;
              var tmp8 = x0 + 1 | 0;
              // Inline function 'kotlin.comparisons.maxOf' call
              var b_3 = imul(x + 1 | 0, qb) / w | 0;
              x1 = Math.max(tmp8, b_3);
              y0 = imul(y, qh) / h | 0;
              var tmp10 = y0 + 1 | 0;
              // Inline function 'kotlin.comparisons.maxOf' call
              var b_4 = imul(y + 1 | 0, qh) / h | 0;
              y1 = Math.max(tmp10, b_4);
            }
            var summe = 0;
            var n = 0;
            var inductionVariable_1 = y0;
            if (inductionVariable_1 < y1)
              do {
                var sy = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                var inductionVariable_2 = x0;
                if (inductionVariable_2 < x1)
                  do {
                    var sx = inductionVariable_2;
                    inductionVariable_2 = inductionVariable_2 + 1 | 0;
                    var v = p[imul(sy, qb) + sx | 0];
                    summe = summe + (((imul(v >> 16 & 255, 299) + imul(v >> 8 & 255, 587) | 0) + imul(v & 255, 114) | 0) / 1000 | 0) | 0;
                    n = n + 1 | 0;
                  }
                   while (inductionVariable_2 < x1);
              }
               while (inductionVariable_1 < y1);
            grau[imul(y, w) + x | 0] = hell[summe / n | 0];
          }
           while (inductionVariable_0 < w);
      }
       while (inductionVariable < h);
    var punkte = booleanArray(imul(w, h));
    var inductionVariable_3 = 0;
    if (inductionVariable_3 < h)
      do {
        var y_0 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var r = (y_0 % 2 | 0) === 0 ? 1 : -1;
        var x_0 = r === 1 ? 0 : w - 1 | 0;
        while (0 <= x_0 ? x_0 < w : false) {
          var i = imul(y_0, w) + x_0 | 0;
          var schwarz = grau[i] < 128.0;
          punkte[i] = schwarz;
          var f = grau[i] - (schwarz ? 0.0 : 255.0);
          var containsArg = x_0 + r | 0;
          if (0 <= containsArg ? containsArg < w : false) {
            var _index_0__fvwizt = i + r | 0;
            grau[_index_0__fvwizt] = grau[_index_0__fvwizt] + f * 7 / 16;
          }
          if ((y_0 + 1 | 0) < h) {
            var containsArg_0 = x_0 - r | 0;
            if (0 <= containsArg_0 ? containsArg_0 < w : false) {
              var _index_0__fvwizt_0 = (i + w | 0) - r | 0;
              grau[_index_0__fvwizt_0] = grau[_index_0__fvwizt_0] + f * 3 / 16;
            }
            var _index_0__fvwizt_1 = i + w | 0;
            grau[_index_0__fvwizt_1] = grau[_index_0__fvwizt_1] + f * 5 / 16;
            var containsArg_1 = x_0 + r | 0;
            if (0 <= containsArg_1 ? containsArg_1 < w : false) {
              var _index_0__fvwizt_2 = (i + w | 0) + r | 0;
              grau[_index_0__fvwizt_2] = grau[_index_0__fvwizt_2] + f / 16;
            }
          }
          x_0 = x_0 + r | 0;
        }
      }
       while (inductionVariable_3 < h);
    return new Bon(w, h, punkte);
  }
  function bonDaten(bon) {
    var zeile = (bon.breite_1 + 7 | 0) / 8 | 0;
    var streifen = 128;
    var anzahl = ((bon.hoehe_1 + streifen | 0) - 1 | 0) / streifen | 0;
    var aus = new Int8Array(((2 + imul(anzahl, 8) | 0) + imul(zeile, bon.hoehe_1) | 0) + 7 | 0);
    var n = {_v: 0};
    bonDaten$schreib(aus, n, new Int32Array([27, 64]));
    var y = 0;
    while (y < bon.hoehe_1) {
      // Inline function 'kotlin.comparisons.minOf' call
      var b = bon.hoehe_1 - y | 0;
      var h = Math.min(streifen, b);
      bonDaten$schreib(aus, n, new Int32Array([29, 118, 48, 0, zeile & 255, zeile >> 8, h & 255, h >> 8]));
      var inductionVariable = y;
      var last = y + h | 0;
      if (inductionVariable < last)
        do {
          var sy = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < zeile)
            do {
              var bx = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var v = 0;
              var inductionVariable_1 = 0;
              if (inductionVariable_1 < 8)
                do {
                  var bit = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  var x = imul(bx, 8) + bit | 0;
                  if (x < bon.breite_1 && bon.punkte_1[imul(sy, bon.breite_1) + x | 0])
                    v = v | 128 >> bit;
                }
                 while (inductionVariable_1 < 8);
              var _unary__edvuaz = n._v;
              n._v = _unary__edvuaz + 1 | 0;
              aus[_unary__edvuaz] = toByte(v);
            }
             while (inductionVariable_0 < zeile);
        }
         while (inductionVariable < last);
      y = y + h | 0;
    }
    bonDaten$schreib(aus, n, new Int32Array([27, 100, 4]));
    bonDaten$schreib(aus, n, new Int32Array([29, 86, 66, 0]));
    return aus;
  }
  function bonVorschau(bon) {
    var b = new BufferedImage(bon.breite_1, bon.hoehe_1, 1);
    var p = pixelLesen(b);
    var inductionVariable = 0;
    var last = p.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        p[i] = bon.punkte_1[i] ? -14014416 : -131848;
      }
       while (inductionVariable <= last);
    pixelSchreiben(b, p);
    return b;
  }
  function bonDaten$schreib(aus, n, w) {
    var inductionVariable = 0;
    var last = w.length;
    while (inductionVariable < last) {
      var v = w[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = n._v;
      n._v = _unary__edvuaz + 1 | 0;
      aus[_unary__edvuaz] = toByte(v);
    }
  }
  var Companion_instance_9;
  function Companion_getInstance_9() {
    if (Companion_instance_9 === VOID)
      new Companion_9();
    return Companion_instance_9;
  }
  var Companion_instance_10;
  function Companion_getInstance_10() {
    return Companion_instance_10;
  }
  var Companion_instance_11;
  function Companion_getInstance_11() {
    if (Companion_instance_11 === VOID)
      new Companion_11();
    return Companion_instance_11;
  }
  var Companion_instance_12;
  function Companion_getInstance_12() {
    return Companion_instance_12;
  }
  function setzeT($this) {
    $this.ctx_1.setTransform($this.t_1.m00__1, $this.t_1.m10__1, $this.t_1.m01__1, $this.t_1.m11__1, $this.t_1.m02__1, $this.t_1.m12__1);
  }
  function nativ($this, u, mitT) {
    var p = new Path2D();
    var z = !(mitT == null) ? u.verschoben_ddtp9z_k$(mitT).zahlen_1 : u.zahlen_1;
    var i = 0;
    var _iterator__ex2g4s = u.arten_1.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var art = _iterator__ex2g4s.next_20eer_k$();
      switch (art) {
        case 0:
          p.moveTo(z.get_c1px32_k$(i), z.get_c1px32_k$(i + 1 | 0));
          i = i + 2 | 0;
          break;
        case 1:
          p.lineTo(z.get_c1px32_k$(i), z.get_c1px32_k$(i + 1 | 0));
          i = i + 2 | 0;
          break;
        case 2:
          p.quadraticCurveTo(z.get_c1px32_k$(i), z.get_c1px32_k$(i + 1 | 0), z.get_c1px32_k$(i + 2 | 0), z.get_c1px32_k$(i + 3 | 0));
          i = i + 4 | 0;
          break;
        case 3:
          p.bezierCurveTo(z.get_c1px32_k$(i), z.get_c1px32_k$(i + 1 | 0), z.get_c1px32_k$(i + 2 | 0), z.get_c1px32_k$(i + 3 | 0), z.get_c1px32_k$(i + 4 | 0), z.get_c1px32_k$(i + 5 | 0));
          i = i + 6 | 0;
          break;
        default:
          p.closePath();
          break;
      }
    }
    return p;
  }
  function nativ$default($this, u, mitT, $super) {
    mitT = mitT === VOID ? null : mitT;
    return nativ($this, u, mitT);
  }
  function wendeClipsAn($this) {
    $this.ctx_1.restore();
    $this.ctx_1.save();
    $this.ctx_1.setTransform(1, 0, 0, 1, 0, 0);
    var _iterator__ex2g4s = $this.clips_1.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var c = _iterator__ex2g4s.next_20eer_k$();
      $this.ctx_1.clip(c);
    }
    setzeT($this);
  }
  function stil($this) {
    var p = $this.paint_1;
    var tmp;
    if (p instanceof Color) {
      tmp = p.css_1;
    } else {
      if (p instanceof GradientPaint) {
        var g = $this.ctx_1.createLinearGradient(p.x1__1, p.y1__1, p.x2__1, p.y2__1);
        g.addColorStop(0, p.c1__1.css_1);
        g.addColorStop(1, p.c2__1.css_1);
        tmp = g;
      } else {
        if (p instanceof LinearGradientPaint) {
          var g_0 = $this.ctx_1.createLinearGradient(p.x1__1, p.y1__1, p.x2__1, p.y2__1);
          var inductionVariable = 0;
          var last = p.farben_1.length - 1 | 0;
          if (inductionVariable <= last)
            do {
              var i = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              g_0.addColorStop(p.anteile_1[i], p.farben_1[i].css_1);
            }
             while (inductionVariable <= last);
          tmp = g_0;
        } else {
          tmp = '#000';
        }
      }
    }
    return tmp;
  }
  function bereite($this, fuellen) {
    var tmp = $this.composite_1;
    var c = tmp instanceof AlphaComposite ? tmp : THROW_CCE();
    switch (c.regel_1) {
      case 1:
        $this.ctx_1.globalCompositeOperation = 'destination-out';
        $this.ctx_1.globalAlpha = 1;
        break;
      case 2:
        $this.ctx_1.globalCompositeOperation = 'destination-in';
        $this.ctx_1.globalAlpha = 1;
        break;
      default:
        $this.ctx_1.globalCompositeOperation = 'source-over';
        $this.ctx_1.globalAlpha = c.alpha_1;
        break;
    }
    var s = c.regel_1 === 1 ? '#000' : stil($this);
    if (fuellen) {
      $this.ctx_1.fillStyle = s;
    } else {
      $this.ctx_1.strokeStyle = s;
      $this.ctx_1.lineWidth = $this.stroke_1.lineWidth_1;
      var tmp1_subject = $this.stroke_1.cap_1;
      $this.ctx_1.lineCap = tmp1_subject === 1 ? 'round' : tmp1_subject === 0 ? 'butt' : 'square';
      var tmp2_subject = $this.stroke_1.join_1;
      $this.ctx_1.lineJoin = tmp2_subject === 1 ? 'round' : tmp2_subject === 2 ? 'bevel' : 'miter';
      var d = $this.stroke_1.dash_1;
      if (!(d == null)) {
        $this.ctx_1.setLineDash(toTypedArray(d));
        $this.ctx_1.lineDashOffset = $this.stroke_1.phase_1;
      } else {
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$2 = [];
        $this.ctx_1.setLineDash(tmp$ret$2);
      }
    }
  }
  function aussen($this, s) {
    var p = nativ$default($this, s.umriss_dwtnyp_k$());
    p.rect(-100000, -100000, 200000, 200000);
    return p;
  }
  var Companion_instance_13;
  function Companion_getInstance_13() {
    return Companion_instance_13;
  }
  var Companion_instance_14;
  function Companion_getInstance_14() {
    return Companion_instance_14;
  }
  var Companion_instance_15;
  function Companion_getInstance_15() {
    return Companion_instance_15;
  }
  function ton($this, teile, laut) {
    var werte = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    var inductionVariable = 0;
    var last = teile.length;
    while (inductionVariable < last) {
      var _destruct__k2r9zo = teile[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var von = _destruct__k2r9zo.component1_7eebsc_k$();
      var bis = _destruct__k2r9zo.component2_7eebsb_k$();
      var ms = _destruct__k2r9zo.component3_7eebsa_k$();
      var n = imul(22050, ms) / 1000 | 0;
      var phase = 0.0;
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < n)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var t = i / n;
          phase = phase + 2 * 3.141592653589793 * (von + (bis - von) * t) / 22050;
          // Inline function 'kotlin.comparisons.minOf' call
          var b = i / (22050 * 0.004);
          var tmp = Math.min(1.0, b);
          // Inline function 'kotlin.math.exp' call
          var x = -3.2 * t;
          var huelle = tmp * Math.exp(x);
          // Inline function 'kotlin.math.sin' call
          var x_0 = phase;
          var tmp$ret$2 = Math.sin(x_0);
          werte.add_utx5q5_k$(toShort(numberToInt(tmp$ret$2 * huelle * laut * 32767)));
        }
         while (inductionVariable_0 < n);
    }
    var bytes = new Int8Array(imul(werte.get_size_woubt6_k$(), 2));
    var iterator = werte.iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var i_0 = index;
      index = index + 1 | 0;
      var w = iterator.next_20eer_k$();
      bytes[imul(i_0, 2)] = toByte(w & 255);
      bytes[imul(i_0, 2) + 1 | 0] = toByte(w >> 8 & 255);
    }
    return bytes;
  }
  function ton$default($this, teile, laut, $super) {
    laut = laut === VOID ? 0.22 : laut;
    return ton($this, teile, laut);
  }
  function spiele($this, daten) {
    $this.zaehler_1 = $this.zaehler_1 + 1 | 0;
    if ($this.an_1) {
      tonAusgabe(daten);
    }
  }
  function laut($this, ms, laut, obertoene, rausch, freq, huelle) {
    var n = imul(22050, ms) / 1000 | 0;
    var aus = new Int16Array(n);
    var z = Random_1(1);
    var summe = sum(obertoene);
    var phase = 0.0;
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = i / n;
        phase = phase + 2 * 3.141592653589793 * freq(t) / 22050;
        var s = 0.0;
        var inductionVariable_0 = 0;
        var last = obertoene.length - 1 | 0;
        if (inductionVariable_0 <= last)
          do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp = s;
            var tmp_0 = obertoene[k];
            // Inline function 'kotlin.math.sin' call
            var x = phase * (k + 1 | 0);
            s = tmp + tmp_0 * Math.sin(x);
          }
           while (inductionVariable_0 <= last);
        s = s / summe * (1 - rausch) + (z.nextDouble_s2xvfg_k$() * 2 - 1) * rausch;
        aus[i] = toShort(coerceIn_0(numberToInt(s * huelle(t) * laut * 32767), -32767, 32767));
      }
       while (inductionVariable < n);
    return aus;
  }
  function stille($this, ms) {
    return new Int16Array(imul(22050, ms) / 1000 | 0);
  }
  function bogen($this, t, an, ab) {
    // Inline function 'kotlin.math.min' call
    var b = t / an;
    var tmp = Math.min(1.0, b);
    // Inline function 'kotlin.math.min' call
    var b_0 = (1 - t) / ab;
    return tmp * Math.min(1.0, b_0);
  }
  function zusammen($this, teile) {
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var inductionVariable = 0;
    var last = teile.length;
    while (inductionVariable < last) {
      var element = teile[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = sum;
      // Inline function 'Klang.zusammen.<anonymous>' call
      sum = tmp + element.length | 0;
    }
    var tmp$ret$1 = sum;
    var bytes = new Int8Array(imul(tmp$ret$1, 2));
    var i = 0;
    var inductionVariable_0 = 0;
    var last_0 = teile.length;
    while (inductionVariable_0 < last_0) {
      var teil = teile[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var inductionVariable_1 = 0;
      var last_1 = teil.length;
      while (inductionVariable_1 < last_1) {
        var w = teil[inductionVariable_1];
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var _unary__edvuaz = i;
        i = _unary__edvuaz + 1 | 0;
        bytes[_unary__edvuaz] = toByte(w & 255);
        var _unary__edvuaz_0 = i;
        i = _unary__edvuaz_0 + 1 | 0;
        bytes[_unary__edvuaz_0] = toByte(w >> 8 & 255);
      }
    }
    return bytes;
  }
  function _get_tierToene__n513si($this) {
    var tmp0 = $this.tierToene$delegate_1;
    // Inline function 'kotlin.getValue' call
    tierToene$factory();
    return tmp0.get_value_j01efc_k$();
  }
  function Klang$tierToene$delegate$lambda() {
    // Inline function 'kotlin.doubleArrayOf' call
    var voll = new Float64Array([1.0, 0.7, 0.9, 0.5, 0.35, 0.2]);
    var tmp = Klang_getInstance();
    var tmp_0 = Klang_getInstance();
    var tmp_1 = Klang$tierToene$delegate$lambda$lambda;
    var tmp_2 = zusammen(tmp, [laut(tmp_0, 620, 0.28, voll, 0.0, tmp_1, Klang$tierToene$delegate$lambda$lambda_0)]);
    var tmp_3 = zusammen(Klang_getInstance(), [invoke$wuff(), stille(Klang_getInstance(), 110), invoke$wuff()]);
    var tmp_4 = zusammen(Klang_getInstance(), [invoke$blubb(350.0), stille(Klang_getInstance(), 60), invoke$blubb(450.0), stille(Klang_getInstance(), 60), invoke$blubb(600.0)]);
    var tmp_5 = Klang_getInstance();
    var tmp_6 = Klang_getInstance();
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_7 = new Float64Array([1.0, 0.3]);
    var tmp_8 = Klang$tierToene$delegate$lambda$lambda_1;
    var tmp_9 = zusammen(tmp_5, [laut(tmp_6, 520, 0.12, tmp_7, 0.0, tmp_8, Klang$tierToene$delegate$lambda$lambda_2)]);
    var tmp_10 = zusammen(Klang_getInstance(), [invoke$piep(95), stille(Klang_getInstance(), 70), invoke$piep(95), stille(Klang_getInstance(), 70), invoke$piep(170)]);
    var tmp_11 = zusammen(Klang_getInstance(), [invoke$hopp(), stille(Klang_getInstance(), 90), invoke$hopp()]);
    var tmp_12 = Klang_getInstance();
    var tmp_13 = Klang_getInstance();
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_14 = new Float64Array([1.0, 0.5, 0.25]);
    var tmp_15 = Klang$tierToene$delegate$lambda$lambda_3;
    var tmp_16 = laut(tmp_13, 260, 0.28, tmp_14, 0.0, tmp_15, Klang$tierToene$delegate$lambda$lambda_4);
    var tmp_17 = stille(Klang_getInstance(), 120);
    var tmp_18 = Klang_getInstance();
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_19 = new Float64Array([1.0, 0.5, 0.25]);
    var tmp_20 = Klang$tierToene$delegate$lambda$lambda_5;
    var tmp_21 = zusammen(tmp_12, [tmp_16, tmp_17, laut(tmp_18, 300, 0.28, tmp_19, 0.0, tmp_20, Klang$tierToene$delegate$lambda$lambda_6)]);
    var tmp_22 = Klang_getInstance();
    var tmp_23 = Klang_getInstance();
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_24 = new Float64Array([1.0, 0.8, 0.6, 0.5, 0.4]);
    var tmp_25 = Klang$tierToene$delegate$lambda$lambda_7;
    return listOf_0([tmp_2, tmp_3, tmp_4, tmp_9, tmp_10, tmp_11, tmp_21, zusammen(tmp_22, [laut(tmp_23, 420, 0.14, tmp_24, 0.0, tmp_25, Klang$tierToene$delegate$lambda$lambda_8)])]);
  }
  function invoke$wuff() {
    var tmp = Klang_getInstance();
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_0 = new Float64Array([1.0, 0.9, 0.8, 0.7, 0.5, 0.4, 0.3]);
    var tmp_1 = Klang$tierToene$delegate$lambda$wuff$lambda;
    return laut(tmp, 130, 0.34, tmp_0, 0.22, tmp_1, Klang$tierToene$delegate$lambda$wuff$lambda_0);
  }
  function invoke$blubb(f) {
    var tmp = Klang_getInstance();
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_0 = new Float64Array([1.0]);
    var tmp_1 = Klang$tierToene$delegate$lambda$blubb$lambda(f);
    return laut(tmp, 90, 0.25, tmp_0, 0.0, tmp_1, Klang$tierToene$delegate$lambda$blubb$lambda_0);
  }
  function invoke$piep(ms) {
    var tmp = Klang_getInstance();
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_0 = new Float64Array([1.0, 0.2]);
    var tmp_1 = Klang$tierToene$delegate$lambda$piep$lambda;
    return laut(tmp, ms, 0.2, tmp_0, 0.0, tmp_1, Klang$tierToene$delegate$lambda$piep$lambda_0);
  }
  function invoke$hopp() {
    var tmp = Klang_getInstance();
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_0 = new Float64Array([1.0, 0.4]);
    var tmp_1 = Klang$tierToene$delegate$lambda$hopp$lambda;
    return laut(tmp, 150, 0.25, tmp_0, 0.0, tmp_1, Klang$tierToene$delegate$lambda$hopp$lambda_0);
  }
  function Klang$tierToene$delegate$lambda$lambda(t) {
    // Inline function 'kotlin.math.min' call
    var b = t * 1.25;
    // Inline function 'kotlin.math.sin' call
    var x = 3.141592653589793 * Math.min(1.0, b);
    return 520 + 330 * Math.sin(x) - 120 * t;
  }
  function Klang$tierToene$delegate$lambda$lambda_0(t) {
    return bogen(Klang_getInstance(), t, 0.12, 0.45);
  }
  function Klang$tierToene$delegate$lambda$lambda_1(t) {
    // Inline function 'kotlin.math.sin' call
    var x = 2 * 3.141592653589793 * 3 * t;
    return 1300 + 250 * Math.sin(x);
  }
  function Klang$tierToene$delegate$lambda$lambda_2(t) {
    var tmp = bogen(Klang_getInstance(), t, 0.1, 0.3);
    // Inline function 'kotlin.math.sin' call
    var x = 2 * 3.141592653589793 * 14 * t;
    return tmp * (0.55 + 0.45 * Math.sin(x));
  }
  function Klang$tierToene$delegate$lambda$lambda_3(t) {
    return 190 - 30 * t;
  }
  function Klang$tierToene$delegate$lambda$lambda_4(t) {
    return bogen(Klang_getInstance(), t, 0.1, 0.4);
  }
  function Klang$tierToene$delegate$lambda$lambda_5(t) {
    return 150 - 20 * t;
  }
  function Klang$tierToene$delegate$lambda$lambda_6(t) {
    return bogen(Klang_getInstance(), t, 0.1, 0.5);
  }
  function Klang$tierToene$delegate$lambda$lambda_7(t) {
    // Inline function 'kotlin.math.sin' call
    var x = 2 * 3.141592653589793 * 5 * t;
    return 230 + 25 * Math.sin(x);
  }
  function Klang$tierToene$delegate$lambda$lambda_8(t) {
    var tmp = bogen(Klang_getInstance(), t, 0.1, 0.3);
    // Inline function 'kotlin.math.sin' call
    var x = 2 * 3.141592653589793 * 38 * t;
    return tmp * (0.6 + 0.4 * Math.sin(x));
  }
  function Klang$tierToene$delegate$lambda$wuff$lambda(t) {
    return 330 - 150 * t;
  }
  function Klang$tierToene$delegate$lambda$wuff$lambda_0(t) {
    return bogen(Klang_getInstance(), t, 0.06, 0.5);
  }
  function Klang$tierToene$delegate$lambda$blubb$lambda($f) {
    return (t) => $f + 500 * t;
  }
  function Klang$tierToene$delegate$lambda$blubb$lambda_0(t) {
    return bogen(Klang_getInstance(), t, 0.1, 0.4);
  }
  function Klang$tierToene$delegate$lambda$piep$lambda(t) {
    // Inline function 'kotlin.math.sin' call
    var x = 3.141592653589793 * t;
    return 2600 + 1500 * Math.sin(x);
  }
  function Klang$tierToene$delegate$lambda$piep$lambda_0(t) {
    return bogen(Klang_getInstance(), t, 0.15, 0.3);
  }
  function Klang$tierToene$delegate$lambda$hopp$lambda(t) {
    return 280 + 420 * t * t;
  }
  function Klang$tierToene$delegate$lambda$hopp$lambda_0(t) {
    return bogen(Klang_getInstance(), t, 0.06, 0.4);
  }
  function Klang$note$lambda($hz) {
    return (it) => $hz;
  }
  function Klang$note$lambda_0(t) {
    // Inline function 'kotlin.math.min' call
    var b = t / 0.01;
    var tmp = Math.min(1.0, b);
    // Inline function 'kotlin.math.exp' call
    var x = -5.5 * t;
    return tmp * Math.exp(x);
  }
  var Klang_instance;
  function Klang_getInstance() {
    if (Klang_instance === VOID)
      new Klang();
    return Klang_instance;
  }
  function tierToene$factory() {
    return getPropertyCallableRef('tierToene', 1, KProperty1, (receiver) => _get_tierToene__n513si(receiver), null);
  }
  function get_K() {
    _init_properties_Malbild_kt__bivl45();
    return K;
  }
  var K;
  function get_MB() {
    _init_properties_Malbild_kt__bivl45();
    return MB;
  }
  var MB;
  function get_MH() {
    _init_properties_Malbild_kt__bivl45();
    return MH;
  }
  var MH;
  function get_GLITZER() {
    _init_properties_Malbild_kt__bivl45();
    return GLITZER;
  }
  var GLITZER;
  function get_ZAUBER() {
    _init_properties_Malbild_kt__bivl45();
    return ZAUBER;
  }
  var ZAUBER;
  function get_maskenDaten() {
    _init_properties_Malbild_kt__bivl45();
    return maskenDaten;
  }
  var maskenDaten;
  function get_masken() {
    _init_properties_Malbild_kt__bivl45();
    return masken;
  }
  var masken;
  function figurMaskeDaten(art, nr) {
    _init_properties_Malbild_kt__bivl45();
    var tmp0 = get_maskenDaten();
    // Inline function 'kotlin.collections.getOrPut' call
    var key = imul(art, 100) + nr | 0;
    var value = tmp0.get_wei43m_k$(key);
    var tmp;
    if (value == null) {
      // Inline function 'figurMaskeDaten.<anonymous>' call
      var answer = pixelLesen(figurMaske(art, nr));
      tmp0.put_4fpzoq_k$(key, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function figurMaske(art, nr) {
    _init_properties_Malbild_kt__bivl45();
    var tmp0 = get_masken();
    // Inline function 'kotlin.collections.getOrPut' call
    var key = imul(art, 100) + nr | 0;
    var value = tmp0.get_wei43m_k$(key);
    var tmp;
    if (value == null) {
      // Inline function 'figurMaske.<anonymous>' call
      var b = new BufferedImage(512, 512, 2);
      var g = b.createGraphics_gx8crr_k$();
      schoen(g);
      g.translate_cys4vy_k$(512 / 2.0, 512 / 2.0);
      g.scale_sr20cm_k$(6.4, 6.4);
      figurUnten(g, art, nr, Companion_getInstance_9().BLACK_1);
      g.dispose_3nnxhr_k$();
      var answer = b;
      tmp0.put_4fpzoq_k$(key, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function spiegelungen(modus) {
    _init_properties_Malbild_kt__bivl45();
    var cx = 1116 / 2.0;
    var cy = 700 / 2.0;
    var tmp;
    switch (modus) {
      case 1:
        tmp = listOf_0([AffineTransform.new_fx_awt_geom_AffineTransform_99tqmf_k$(), spiegelungen$spiegel(cx)]);
        break;
      case 2:
        // Inline function 'kotlin.collections.flatMap' call

        var tmp0 = until(0, 6);
        // Inline function 'kotlin.collections.flatMapTo' call

        var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
        var inductionVariable = tmp0.first_1;
        var last = tmp0.last_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'spiegelungen.<anonymous>' call
            var k = element;
            var dreh = Companion_instance_14.getRotateInstance_wd3shs_k$(k * 3.141592653589793 / 3, cx, cy);
            // Inline function 'kotlin.apply' call
            var this_0 = AffineTransform.new_fx_awt_geom_AffineTransform_gy1qan_k$(dreh);
            // Inline function 'spiegelungen.<anonymous>.<anonymous>' call
            this_0.concatenate_v2jf6d_k$(spiegelungen$spiegel(cx));
            var list = listOf_0([dreh, this_0]);
            addAll(destination, list);
          }
           while (!(element === last));
        tmp = destination;
        break;
      default:
        tmp = listOf(AffineTransform.new_fx_awt_geom_AffineTransform_99tqmf_k$());
        break;
    }
    return tmp;
  }
  function stift($this, b) {
    var g = b.createGraphics_gx8crr_k$();
    schoen(g);
    g.scale_sr20cm_k$(get_K(), get_K());
    return g;
  }
  function maleWelt($this, nr) {
    $this.grund_1 = new BufferedImage(get_MB(), get_MH(), 1);
    var g = stift($this, $this.grund_1);
    welt(g, nr);
    g.dispose_3nnxhr_k$();
    $this.welt_1 = nr;
  }
  function merken($this) {
    $this.zurueck_1.addLast_gaaijb_k$(new Stand($this.grund_1, $this.farbe_1, $this.figuren_1, $this.welt_1));
    if ($this.zurueck_1.size_1 > 15) {
      $this.zurueck_1.removeFirst_58pi0k_k$();
    }
    $this.vor_1.clear_j9egeb_k$();
    $this.geaendert_1 = true;
  }
  function setze($this, s) {
    $this.grund_1 = s.grund_1;
    $this.farbe_1 = s.farbe_1;
    $this.figuren_1 = s.figuren_1;
    $this.welt_1 = s.welt_1;
  }
  function bereiche($this, ax, ay, bx, by, cx, cy) {
    var tmp0_subject = $this.art_1;
    var rand = 8 + (tmp0_subject === 4 ? ($this.breite_1 * 1.1 + 6) * 3.4 : tmp0_subject === 6 ? $this.breite_1 * 1.6 + 24 : tmp0_subject === 9 ? $this.breite_1 * 2 + 44 : tmp0_subject === 10 ? $this.breite_1 * 2 + 20 : tmp0_subject === 1 ? $this.breite_1 * 1.4 : $this.breite_1);
    // Inline function 'kotlin.math.min' call
    // Inline function 'kotlin.math.min' call
    var b = Math.min(bx, cx);
    var l = Math.min(ax, b) - rand;
    // Inline function 'kotlin.math.min' call
    // Inline function 'kotlin.math.min' call
    var b_0 = Math.min(by, cy);
    var o = Math.min(ay, b_0) - rand;
    // Inline function 'kotlin.math.max' call
    // Inline function 'kotlin.math.max' call
    var b_1 = Math.max(bx, cx);
    var r = Math.max(ax, b_1) + rand;
    // Inline function 'kotlin.math.max' call
    // Inline function 'kotlin.math.max' call
    var b_2 = Math.max(by, cy);
    var u = Math.max(ay, b_2) + rand;
    var feld = Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(l, o, r - l, u - o);
    // Inline function 'kotlin.collections.map' call
    var this_0 = $this.durchgaenge_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s.next_20eer_k$();
      // Inline function 'Malbild.bereiche.<anonymous>' call
      var tmp$ret$8 = item.createTransformedShape_yts5ur_k$(feld).get_bounds2D_48s68g_k$();
      destination.add_utx5q5_k$(tmp$ret$8);
    }
    return destination;
  }
  function stueck($this, ax, ay, cx, cy, bx, by, punkt) {
    var tmp0_elvis_lhs = $this.gs_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var g = tmp;
    var tmp0 = bx - ax;
    // Inline function 'kotlin.math.hypot' call
    var y = by - ay;
    if (hypot(tmp0, y) > 0.01) {
      var tmp_0 = $this;
      var tmp2 = by - ay;
      // Inline function 'kotlin.math.atan2' call
      var x = bx - ax;
      tmp_0.richtung_1 = Math.atan2(tmp2, x);
    }
    var keim = $this.zufall_1.nextLong_njwv0v_k$();
    var rest0 = $this.rest_1;
    var schritt0 = $this.schritt_1;
    var _iterator__ex2g4s = $this.durchgaenge_1.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var t = _iterator__ex2g4s.next_20eer_k$();
      $this.wuerfel_1 = Random_0(keim);
      $this.rest_1 = rest0;
      $this.schritt_1 = schritt0;
      g.set_transform_jqh5mt_k$($this.basis_1);
      g.transform_fdzmde_k$(t);
      maleStueck($this, g, ax, ay, cx, cy, bx, by, punkt);
    }
    g.set_transform_jqh5mt_k$($this.basis_1);
    var f = $this.zielFigur_1;
    var ebene = $this.figurEbene_1;
    if (!(f == null) && !(ebene == null)) {
      var gm = ebene.createGraphics_gx8crr_k$();
      gm.composite_1 = Companion_getInstance_11().DstIn_1;
      gm.drawImage_y4oraa_k$(figurMaske(f.art_1, f.nr_1), 0, 0, null);
      gm.dispose_3nnxhr_k$();
    }
  }
  function stueck$default($this, ax, ay, cx, cy, bx, by, punkt, $super) {
    punkt = punkt === VOID ? false : punkt;
    return stueck($this, ax, ay, cx, cy, bx, by, punkt);
  }
  function maleStueck($this, g, ax, ay, cx, cy, bx, by, punkt) {
    var kurve = Double_6.new_fx_awt_geom_QuadCurve2D_Double_utmu96_k$(ax, ay, cx, cy, bx, by);
    var z = $this.wuerfel_1;
    var tmp;
    if (punkt) {
      // Inline function 'kotlin.intArrayOf' call
      var tmp$ret$0 = new Int32Array([0, 1, 3, 5, 6, 8]);
      tmp = contains(tmp$ret$0, $this.art_1);
    } else {
      tmp = false;
    }
    if (tmp) {
      g.set_color_rdzxj6_k$($this.art_1 === 5 ? Companion_getInstance_9().getHSBColor_j1i5yi_k$(0.0, 0.85, 1.0) : $this.col_1);
      g.fill_miyyos_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(ax - $this.breite_1 / 2, ay - $this.breite_1 / 2, $this.breite_1, $this.breite_1));
    }
    switch ($this.art_1) {
      case 0:
      case 3:
      case 8:
        g.set_color_rdzxj6_k$($this.col_1);
        g.stroke_1 = strich($this.breite_1);
        g.draw_3xuw63_k$(kurve);
        break;
      case 1:
        g.set_color_rdzxj6_k$($this.col_1);
        g.stroke_1 = strich($this.pinselB_1);
        g.draw_3xuw63_k$(kurve);
        break;
      case 5:
        g.set_color_rdzxj6_k$(Companion_getInstance_9().getHSBColor_j1i5yi_k$($this.weg_1 / 420.0 % 1.0, 0.85, 1.0));
        g.stroke_1 = strich($this.breite_1);
        g.draw_3xuw63_k$(kurve);
        break;
      case 6:
        g.set_color_rdzxj6_k$($this.col_1);
        g.stroke_1 = strich($this.breite_1);
        g.draw_3xuw63_k$(kurve);
        // Inline function 'Malbild.entlang' call

        var tmp1 = bx - ax;
        // Inline function 'kotlin.math.hypot' call

        var y = by - ay;
        var d = hypot(tmp1, y);
        var pos = $this.rest_1;
        while (pos <= d) {
          var t = d === 0.0 ? 0.0 : pos / d;
          var tmp6 = ax + (bx - ax) * t;
          // Inline function 'Malbild.maleStueck.<anonymous>' call
          var y_0 = ay + (by - ay) * t;
          var gr = 2.5 + z.nextDouble_s2xvfg_k$() * 4 + $this.breite_1 * 0.15;
          var streu = $this.breite_1 * 1.6 + 14;
          g.set_color_rdzxj6_k$(get_GLITZER().get_c1px32_k$(z.nextInt_kn2qxo_k$(get_GLITZER().get_size_woubt6_k$())));
          g.fill_miyyos_k$(stern(tmp6 + (z.nextDouble_s2xvfg_k$() - 0.5) * streu, y_0 + (z.nextDouble_s2xvfg_k$() - 0.5) * streu, gr, gr * 0.4, 4));
          pos = pos + 13.0;
        }

        $this.rest_1 = pos - d;
        break;
      case 2:
        // Inline function 'kotlin.math.max' call

        var b = $this.breite_1 * 0.22;
        // Inline function 'Malbild.entlang' call

        var abstand = Math.max(1.0, b);
        var tmp5 = bx - ax;
        // Inline function 'kotlin.math.hypot' call

        var y_1 = by - ay;
        var d_0 = hypot(tmp5, y_1);
        var pos_0 = $this.rest_1;
        while (pos_0 <= d_0) {
          var t_0 = d_0 === 0.0 ? 0.0 : pos_0 / d_0;
          var tmp14 = ax + (bx - ax) * t_0;
          // Inline function 'Malbild.maleStueck.<anonymous>' call
          var y_2 = ay + (by - ay) * t_0;
          var n = numberToInt($this.breite_1 * $this.breite_1 * 0.06) + 4 | 0;
          // Inline function 'kotlin.repeat' call
          var inductionVariable = 0;
          if (inductionVariable < n)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              // Inline function 'Malbild.maleStueck.<anonymous>.<anonymous>' call
              var a = z.nextDouble_s2xvfg_k$() * 2 * 3.141592653589793;
              // Inline function 'kotlin.math.sqrt' call
              var x = z.nextDouble_s2xvfg_k$();
              var r = Math.sqrt(x) * $this.breite_1 / 2;
              var s = 0.9 + z.nextDouble_s2xvfg_k$() * 1.3;
              g.set_color_rdzxj6_k$(new Color($this.col_1.red_1, $this.col_1.green_1, $this.col_1.blue_1, 110 + z.nextInt_kn2qxo_k$(120) | 0));
              // Inline function 'kotlin.math.cos' call
              var tmp_0 = tmp14 + r * Math.cos(a);
              // Inline function 'kotlin.math.sin' call
              var tmp$ret$6 = Math.sin(a);
              g.fill_miyyos_k$(Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(tmp_0, y_2 + r * tmp$ret$6, s, s));
            }
             while (inductionVariable < n);
          pos_0 = pos_0 + abstand;
        }

        $this.rest_1 = pos_0 - d_0;
        break;
      case 4:
        var sigma = $this.breite_1 * 1.1 + 6;
        g.set_color_rdzxj6_k$(new Color($this.col_1.red_1, $this.col_1.green_1, $this.col_1.blue_1, 175));
        // Inline function 'kotlin.repeat' call

        var times = numberToInt($this.breite_1 * 3) + 14 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < times)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            // Inline function 'Malbild.maleStueck.<anonymous>' call
            var r_0 = 0.5 + z.nextDouble_s2xvfg_k$() * 0.9;
            g.fill_miyyos_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(bx + nextGaussian(z) * sigma - r_0, by + nextGaussian(z) * sigma - r_0, r_0 * 2, r_0 * 2));
          }
           while (inductionVariable_0 < times);
        break;
      case 9:
        // Inline function 'Malbild.entlang' call

        var abstand_0 = 26.0 + $this.breite_1;
        var tmp11 = bx - ax;
        // Inline function 'kotlin.math.hypot' call

        var y_3 = by - ay;
        var d_1 = hypot(tmp11, y_3);
        var pos_1 = $this.rest_1;
        while (pos_1 <= d_1) {
          var t_1 = d_1 === 0.0 ? 0.0 : pos_1 / d_1;
          var tmp22 = ax + (bx - ax) * t_1;
          // Inline function 'Malbild.maleStueck.<anonymous>' call
          var y_4 = ay + (by - ay) * t_1;
          var gr_0 = 7 + z.nextDouble_s2xvfg_k$() * 7 + $this.breite_1 * 0.5;
          var streu_0 = $this.breite_1 * 0.8 + 12;
          var px = tmp22 + (z.nextDouble_s2xvfg_k$() - 0.5) * streu_0;
          var py = y_4 + (z.nextDouble_s2xvfg_k$() - 0.5) * streu_0;
          g.set_color_rdzxj6_k$(get_ZAUBER().get_c1px32_k$(z.nextInt_kn2qxo_k$(get_ZAUBER().get_size_woubt6_k$())));
          switch (z.nextInt_kn2qxo_k$(3)) {
            case 0:
              g.fill_miyyos_k$(stern(px, py, gr_0, gr_0 * 0.45, 5));
              break;
            case 1:
              g.fill_miyyos_k$(herz(px, py, gr_0 * 0.8));
              break;
            default:
              g.fill_miyyos_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(px - gr_0 * 0.6, py - gr_0 * 0.6, gr_0 * 1.2, gr_0 * 1.2));
              break;
          }
          g.set_color_rdzxj6_k$(c(16774557));
          // Inline function 'kotlin.repeat' call
          var inductionVariable_1 = 0;
          if (inductionVariable_1 < 3)
            do {
              var index_1 = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              // Inline function 'Malbild.maleStueck.<anonymous>.<anonymous>' call
              var a_0 = z.nextDouble_s2xvfg_k$() * 2 * 3.141592653589793;
              var r_1 = 1.0 + z.nextDouble_s2xvfg_k$() * 1.4;
              var tmp_1 = gr_0 * 1.7;
              // Inline function 'kotlin.math.cos' call
              var tmp_2 = px + tmp_1 * Math.cos(a_0) - r_1;
              var tmp_3 = gr_0 * 1.7;
              // Inline function 'kotlin.math.sin' call
              var tmp$ret$9 = Math.sin(a_0);
              g.fill_miyyos_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(tmp_2, py + tmp_3 * tmp$ret$9 - r_1, r_1 * 2, r_1 * 2));
            }
             while (inductionVariable_1 < 3);
          pos_1 = pos_1 + abstand_0;
        }

        $this.rest_1 = pos_1 - d_1;
        break;
      case 10:
        var s_0 = $this.breite_1 * 0.9 + 7;
        // Inline function 'Malbild.entlang' call

        var abstand_1 = s_0 * 2.3;
        var tmp15 = bx - ax;
        // Inline function 'kotlin.math.hypot' call

        var y_5 = by - ay;
        var d_2 = hypot(tmp15, y_5);
        var pos_2 = $this.rest_1;
        while (pos_2 <= d_2) {
          var t_2 = d_2 === 0.0 ? 0.0 : pos_2 / d_2;
          var tmp30 = ax + (bx - ax) * t_2;
          // Inline function 'Malbild.maleStueck.<anonymous>' call
          var y_6 = ay + (by - ay) * t_2;
          g.set_color_rdzxj6_k$($this.col_1);
          musterStempel(g, $this.muster_1, tmp30, y_6, s_0, $this.richtung_1, $this.schritt_1);
          $this.schritt_1 = $this.schritt_1 + 1 | 0;
          pos_2 = pos_2 + abstand_1;
        }

        $this.rest_1 = pos_2 - d_2;
        break;
    }
  }
  function flut($this, pix, b, h, px, py, erlaubt) {
    var z = pix[imul(py, b) + px | 0];
    var zr = z >> 16 & 255;
    var zg = z >> 8 & 255;
    var zb = z & 255;
    var maske = new Int8Array(imul(b, h));
    var stapel = {_v: new Int32Array(4096)};
    var hoehe = {_v: 0};
    flut$lege(hoehe, stapel, imul(py, b) + px | 0);
    $l$loop: while (hoehe._v > 0) {
      var tmp = stapel._v;
      hoehe._v = hoehe._v - 1 | 0;
      var i = tmp[hoehe._v];
      if (!flut$frei(maske, erlaubt, pix, zr, zg, zb, i))
        continue $l$loop;
      var zeile = i / b | 0;
      var anfang = imul(zeile, b);
      var l = i;
      while (l > anfang && flut$frei(maske, erlaubt, pix, zr, zg, zb, l - 1 | 0)) {
        l = l - 1 | 0;
      }
      var r = i;
      while (r < ((anfang + b | 0) - 1 | 0) && flut$frei(maske, erlaubt, pix, zr, zg, zb, r + 1 | 0)) {
        r = r + 1 | 0;
      }
      var inductionVariable = l;
      var last = r;
      if (inductionVariable <= last)
        do {
          var j = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          maske[j] = 1;
        }
         while (!(j === last));
      // Inline function 'kotlin.intArrayOf' call
      var indexedObject = new Int32Array([zeile - 1 | 0, zeile + 1 | 0]);
      var inductionVariable_0 = 0;
      var last_0 = indexedObject.length;
      $l$loop_0: while (inductionVariable_0 < last_0) {
        var nachbar = indexedObject[inductionVariable_0];
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (nachbar < 0 || nachbar >= h)
          continue $l$loop_0;
        var versatz = imul(nachbar - zeile | 0, b);
        var inLauf = false;
        var inductionVariable_1 = l;
        var last_1 = r;
        if (inductionVariable_1 <= last_1)
          do {
            var j_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var f = flut$frei(maske, erlaubt, pix, zr, zg, zb, j_0 + versatz | 0);
            if (f && !inLauf) {
              flut$lege(hoehe, stapel, j_0 + versatz | 0);
            }
            inLauf = f;
          }
           while (!(j_0 === last_1));
      }
    }
    var breit = new Int8Array(imul(b, h));
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < h)
      do {
        var zy = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var inductionVariable_3 = 0;
        if (inductionVariable_3 < b)
          do {
            var zx = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            if (!(maske[imul(zy, b) + zx | 0] === 0)) {
              // Inline function 'kotlin.math.max' call
              var b_0 = zx - 2 | 0;
              var inductionVariable_4 = Math.max(0, b_0);
              var tmp3 = b - 1 | 0;
              // Inline function 'kotlin.math.min' call
              var b_1 = zx + 2 | 0;
              var last_2 = Math.min(tmp3, b_1);
              if (inductionVariable_4 <= last_2)
                do {
                  var dx = inductionVariable_4;
                  inductionVariable_4 = inductionVariable_4 + 1 | 0;
                  breit[imul(zy, b) + dx | 0] = 1;
                }
                 while (!(dx === last_2));
            }
          }
           while (inductionVariable_3 < b);
      }
       while (inductionVariable_2 < h);
    var fertig = new Int8Array(imul(b, h));
    var inductionVariable_5 = 0;
    if (inductionVariable_5 < h)
      do {
        var zy_0 = inductionVariable_5;
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        var inductionVariable_6 = 0;
        if (inductionVariable_6 < b)
          do {
            var zx_0 = inductionVariable_6;
            inductionVariable_6 = inductionVariable_6 + 1 | 0;
            if (!(breit[imul(zy_0, b) + zx_0 | 0] === 0)) {
              // Inline function 'kotlin.math.max' call
              var b_2 = zy_0 - 2 | 0;
              var inductionVariable_7 = Math.max(0, b_2);
              var tmp7 = h - 1 | 0;
              // Inline function 'kotlin.math.min' call
              var b_3 = zy_0 + 2 | 0;
              var last_3 = Math.min(tmp7, b_3);
              if (inductionVariable_7 <= last_3)
                do {
                  var dy = inductionVariable_7;
                  inductionVariable_7 = inductionVariable_7 + 1 | 0;
                  if (erlaubt == null || (erlaubt[imul(dy, b) + zx_0 | 0] >>> 24 | 0) > 0) {
                    fertig[imul(dy, b) + zx_0 | 0] = 1;
                  }
                }
                 while (!(dy === last_3));
            }
          }
           while (inductionVariable_6 < b);
      }
       while (inductionVariable_5 < h);
    return fertig;
  }
  function flut$frei(maske, $erlaubt, $pix, zr, zg, zb, i) {
    if (!(maske[i] === 0))
      return false;
    if (!($erlaubt == null) && ($erlaubt[i] >>> 24 | 0) <= 60)
      return false;
    var p = $pix[i];
    return ((abs((p >> 16 & 255) - zr | 0) + abs((p >> 8 & 255) - zg | 0) | 0) + abs((p & 255) - zb | 0) | 0) <= 54;
  }
  function flut$lege(hoehe, stapel, i) {
    if (hoehe._v === stapel._v.length) {
      stapel._v = copyOf(stapel._v, imul(hoehe._v, 2));
    }
    var tmp = stapel._v;
    var _unary__edvuaz = hoehe._v;
    hoehe._v = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = i;
  }
  function spiegelungen$spiegel(cx) {
    return AffineTransform.new_fx_awt_geom_AffineTransform_4akgvt_k$(-1.0, 0.0, 0.0, 1.0, 2 * cx, 0.0);
  }
  var properties_initialized_Malbild_kt_gihhd3;
  function _init_properties_Malbild_kt__bivl45() {
    if (!properties_initialized_Malbild_kt_gihhd3) {
      properties_initialized_Malbild_kt_gihhd3 = true;
      K = Plattform_getInstance().bildFaktor_1;
      MB = numberToInt(1116 * get_K());
      MH = numberToInt(700 * get_K());
      GLITZER = listOf_0([c(16774557), get_WEISS(), c(16766287), c(16761315)]);
      ZAUBER = listOf_0([c(16734815), c(16765503), c(4054167), c(5227511), c(11766015), c(16748465)]);
      maskenDaten = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
      masken = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
    }
  }
  function get_fenster() {
    _init_properties_PlattformWeb_kt__2o8h8r();
    return fenster;
  }
  var fenster;
  function get_dokument() {
    _init_properties_PlattformWeb_kt__2o8h8r();
    return dokument;
  }
  var dokument;
  function get_huelle() {
    _init_properties_PlattformWeb_kt__2o8h8r();
    return huelle;
  }
  var huelle;
  function set_tonAnlage(_set____db54di) {
    _init_properties_PlattformWeb_kt__2o8h8r();
    tonAnlage = _set____db54di;
  }
  function get_tonAnlage() {
    _init_properties_PlattformWeb_kt__2o8h8r();
    return tonAnlage;
  }
  var tonAnlage;
  function get_tonPuffer() {
    _init_properties_PlattformWeb_kt__2o8h8r();
    return tonPuffer;
  }
  var tonPuffer;
  function jetztMs() {
    _init_properties_PlattformWeb_kt__2o8h8r();
    var tmp = Date.now();
    return numberToLong((!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE());
  }
  function Uhr$start$lambda(this$0) {
    return () => {
      this$0.aktion_1();
      return Unit_instance;
    };
  }
  function pixelLesen(b) {
    _init_properties_PlattformWeb_kt__2o8h8r();
    var roh = b.ctx_1.getImageData(0, 0, b.width_1, b.height_1).data;
    // Inline function 'kotlin.js.unsafeCast' call
    var p = new Int32Array(roh.buffer);
    var inductionVariable = 0;
    var last = p.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var v = p[i];
        p[i] = v & -16711936 | (v & 255) << 16 | v >> 16 & 255;
      }
       while (inductionVariable <= last);
    return p;
  }
  function pixelSchreiben(b, p) {
    _init_properties_PlattformWeb_kt__2o8h8r();
    var bild = b.ctx_1.createImageData(b.width_1, b.height_1);
    var roh = bild.data;
    // Inline function 'kotlin.js.unsafeCast' call
    var ziel = new Int32Array(roh.buffer);
    var inductionVariable = 0;
    var last = p.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var v = p[i];
        ziel[i] = v & -16711936 | (v & 255) << 16 | v >> 16 & 255;
      }
       while (inductionVariable <= last);
    b.ctx_1.putImageData(bild, 0, 0);
  }
  function bildKopie(b) {
    _init_properties_PlattformWeb_kt__2o8h8r();
    var n = new BufferedImage(b.width_1, b.height_1, b.type_1);
    n.ctx_1.clearRect(0, 0, b.width_1, b.height_1);
    n.ctx_1.drawImage(b.canvas_1, 0, 0);
    return n;
  }
  function bildLeeren(b) {
    _init_properties_PlattformWeb_kt__2o8h8r();
    b.ctx_1.save();
    b.ctx_1.setTransform(1, 0, 0, 1, 0, 0);
    b.ctx_1.clearRect(0, 0, b.width_1, b.height_1);
    b.ctx_1.restore();
  }
  function tonAusgabe(daten) {
    _init_properties_PlattformWeb_kt__2o8h8r();
    try {
      if (get_tonAnlage() == null) {
        set_tonAnlage(new (window.AudioContext || window.webkitAudioContext)());
      }
      var anlage = get_tonAnlage();
      if (anlage.state == 'suspended') {
        anlage.resume();
      }
      var puffer = get_tonPuffer().get(daten);
      if (puffer == null) {
        var n = daten.length / 2 | 0;
        puffer = anlage.createBuffer(1, n, 22050);
        var kanal = puffer.getChannelData(0);
        var inductionVariable = 0;
        if (inductionVariable < n)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var wert = daten[imul(i, 2)] & 255 | daten[imul(i, 2) + 1 | 0] << 8;
            kanal[i] = wert / 32768.0;
          }
           while (inductionVariable < n);
        get_tonPuffer().set(daten, puffer);
      }
      var quelle = anlage.createBufferSource();
      quelle.buffer = puffer;
      quelle.connect(anlage.destination);
      quelle.start();
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
      } else {
        throw $p;
      }
    }
  }
  function sprich($this, text) {
    try {
      if (get_huelle() != null) {
        get_huelle().speak(text, $this.tempo_1);
        return Unit_instance;
      }
      var tmp0_elvis_lhs = get_fenster().speechSynthesis;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var synth = tmp;
      synth.cancel();
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(text) === 0)
        return Unit_instance;
      var satz = new SpeechSynthesisUtterance();
      satz.text = text;
      satz.lang = 'de-DE';
      satz.rate = listOf_0([0.8, 1.0, 1.25]).get_c1px32_k$($this.tempo_1);
      synth.speak(satz);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
      } else {
        throw $p;
      }
    }
  }
  function Sprecher$sag$lambda($meine, $text) {
    return () => {
      var tmp;
      if ($meine === Sprecher_instance.nummer_1) {
        sprich(Sprecher_instance, $text);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  var Sprecher_instance;
  function Sprecher_getInstance() {
    return Sprecher_instance;
  }
  function zwei(n) {
    _init_properties_PlattformWeb_kt__2o8h8r();
    return n < 10 ? '0' + n : '' + n;
  }
  function Speicher$bilder$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    // Inline function 'Speicher.bilder.<anonymous>' call
    var tmp = b.zeit_1;
    // Inline function 'Speicher.bilder.<anonymous>' call
    var tmp$ret$1 = a.zeit_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function Speicher$lade$lambda($bild, $fertig) {
    return () => {
      var tmp = $bild.naturalWidth;
      var tmp_0 = (!(tmp == null) ? typeof tmp === 'number' : false) ? tmp : THROW_CCE();
      var tmp_1 = $bild.naturalHeight;
      var b = new BufferedImage(tmp_0, (!(tmp_1 == null) ? typeof tmp_1 === 'number' : false) ? tmp_1 : THROW_CCE(), 2);
      b.ctx_1.drawImage($bild, 0, 0);
      $fertig(b);
      return Unit_instance;
    };
  }
  function Speicher$lade$lambda_0($fertig) {
    return () => {
      $fertig(null);
      return Unit_instance;
    };
  }
  var Speicher_instance;
  function Speicher_getInstance() {
    if (Speicher_instance === VOID)
      new Speicher();
    return Speicher_instance;
  }
  function Plattform$lambda(this$0) {
    return (neu, fehler) => {
      var tmp0_safe_receiver = this$0.updateFertig_1;
      return tmp0_safe_receiver == null ? null : tmp0_safe_receiver(neu, fehler);
    };
  }
  function Plattform$lambda_0(this$0) {
    return () => {
      var tmp0_safe_receiver = this$0.druckerGewaehlt_1;
      return tmp0_safe_receiver == null ? null : tmp0_safe_receiver();
    };
  }
  function Plattform$lambda_1(this$0) {
    return (text, fehler, fertig) => {
      var tmp0_safe_receiver = this$0.druckStand_1;
      return tmp0_safe_receiver == null ? null : tmp0_safe_receiver(text, fehler, fertig);
    };
  }
  function Plattform$lambda_2(this$0) {
    return (text, fertig) => {
      var tmp0_safe_receiver = this$0.updateStand_1;
      return tmp0_safe_receiver == null ? null : tmp0_safe_receiver(text, fertig);
    };
  }
  var Plattform_instance;
  function Plattform_getInstance() {
    if (Plattform_instance === VOID)
      new Plattform();
    return Plattform_instance;
  }
  function bestelle($this) {
    if ($this.bestellt_1)
      return Unit_instance;
    $this.bestellt_1 = true;
    get_fenster().requestAnimationFrame(Flaeche$bestelle$lambda($this));
  }
  function Flaeche$bestelle$lambda(this$0) {
    return (_unused_var__etf5q3) => {
      this$0.zeichneJetzt_qdz7o7_k$();
      return Unit_instance;
    };
  }
  function Flaeche$verbinde$lambda($unten, this$0) {
    return (e) => {
      var tmp;
      var tmp_0 = e.isPrimary;
      if ((!(tmp_0 == null) ? typeof tmp_0 === 'boolean' : false) ? tmp_0 : THROW_CCE()) {
        $unten._v = true;
        try {
          this$0.canvas_1.setPointerCapture(e.pointerId);
        } catch ($p) {
          if ($p instanceof Error) {
            var f = $p;
          } else {
            throw $p;
          }
        }
        var tmp_1 = this$0.get_app_18j9e0_k$();
        var tmp_2 = this$0.get_app_18j9e0_k$();
        var tmp_3 = e.clientX;
        var tmp_4 = tmp_2.zuX_qwmkt3_k$((!(tmp_3 == null) ? typeof tmp_3 === 'number' : false) ? tmp_3 : THROW_CCE());
        var tmp_5 = this$0.get_app_18j9e0_k$();
        var tmp_6 = e.clientY;
        tmp_1.druck_pvy4qn_k$(tmp_4, tmp_5.zuY_e8513c_k$((!(tmp_6 == null) ? typeof tmp_6 === 'number' : false) ? tmp_6 : THROW_CCE()));
        tmp = Unit_instance;
      }
      return e.preventDefault();
    };
  }
  function Flaeche$verbinde$lambda_0(this$0, $unten) {
    return (e) => {
      var tmp;
      var tmp_0 = e.isPrimary;
      if ((!(tmp_0 == null) ? typeof tmp_0 === 'boolean' : false) ? tmp_0 : THROW_CCE()) {
        var tmp_1 = this$0.get_app_18j9e0_k$();
        var tmp_2 = e.clientX;
        var x = tmp_1.zuX_qwmkt3_k$((!(tmp_2 == null) ? typeof tmp_2 === 'number' : false) ? tmp_2 : THROW_CCE());
        var tmp_3 = this$0.get_app_18j9e0_k$();
        var tmp_4 = e.clientY;
        var y = tmp_3.zuY_e8513c_k$((!(tmp_4 == null) ? typeof tmp_4 === 'number' : false) ? tmp_4 : THROW_CCE());
        var tmp_5;
        if ($unten._v) {
          this$0.get_app_18j9e0_k$().zieh_bu9im6_k$(x, y);
          tmp_5 = Unit_instance;
        } else if (e.pointerType == 'mouse') {
          this$0.get_app_18j9e0_k$().bewegt_upzq8i_k$(x, y);
          tmp_5 = Unit_instance;
        }
        tmp = tmp_5;
      }
      return e.preventDefault();
    };
  }
  function Flaeche$verbinde$lambda_1($unten, this$0) {
    return (e) => {
      var tmp;
      var tmp_0 = e.isPrimary;
      if ((!(tmp_0 == null) ? typeof tmp_0 === 'boolean' : false) ? tmp_0 : THROW_CCE()) {
        if ($unten._v) {
          $unten._v = false;
          this$0.get_app_18j9e0_k$().los_ccy7wg_k$();
        }
        this$0.get_app_18j9e0_k$().bewegt_upzq8i_k$(-1.0, -1.0);
        tmp = Unit_instance;
      }
      return e.preventDefault();
    };
  }
  function Flaeche$verbinde$lambda_2(e) {
    return e.preventDefault();
  }
  function Flaeche$verbinde$lambda_3(this$0) {
    return (_unused_var__etf5q3) => {
      this$0.passeAn_vx6bch_k$();
      return Unit_instance;
    };
  }
  function main() {
    _init_properties_PlattformWeb_kt__2o8h8r();
    var flaeche = new Flaeche();
    flaeche.passeAn_vx6bch_k$();
    var app = new MalApp(flaeche);
    flaeche.app_1 = app;
    flaeche.verbinde_il9arv_k$();
    app.starteLeben_hswx7j_k$();
    app.begruessen_hpb9l_k$();
    flaeche.neuZeichnen_2f2kta_k$();
    testHaken(app, flaeche);
    get_fenster().farbenZurueck = main$lambda(app);
    get_fenster().farbenPause = main$lambda_0(app);
  }
  function main$lambda($app) {
    return () => {
      var tmp;
      if (!($app.overlay_1 === 0)) {
        $app.abbrechen_gbvwz2_k$();
        tmp = true;
      } else if ($app.modus_1 === 1) {
        $app.verlasseSpiele_eqyu27_k$();
        tmp = true;
      } else {
        tmp = false;
      }
      return tmp;
    };
  }
  function main$lambda_0($app) {
    return () => {
      $app.sichereBeiPause_6tqxyb_k$();
      return Unit_instance;
    };
  }
  var properties_initialized_PlattformWeb_kt_z92qx9;
  function _init_properties_PlattformWeb_kt__2o8h8r() {
    if (!properties_initialized_PlattformWeb_kt_z92qx9) {
      properties_initialized_PlattformWeb_kt_z92qx9 = true;
      fenster = window;
      dokument = document;
      huelle = typeof window.Android === 'undefined' ? null : window.Android;
      tonAnlage = null;
      tonPuffer = new Map();
    }
  }
  function mainWrapper() {
    main();
  }
  function speichereStand($this) {
    return Speicher_getInstance().setzeWert_a750fh_k$('sterne', $this.sterne_1.toString());
  }
  function feiere($this) {
    var tmp0_elvis_lhs = $this.aktiv_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var vorher = $this.sterne_1;
    $this.feierSterne_1 = 1 + s.stufe_1 | 0;
    $this.sterne_1 = $this.sterne_1 + $this.feierSterne_1 | 0;
    speichereStand($this);
    var tmp_0 = $this;
    var tmp0 = numberRangeToNumber(8, 15);
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable = tmp0.first_1;
      var last = tmp0.last_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'Spielwiese.feiere.<anonymous>' call
          var it = element;
          if (vorher < get_BELOHNUNG_AB().get_c1px32_k$(it - 8 | 0) && $this.sterne_1 >= get_BELOHNUNG_AB().get_c1px32_k$(it - 8 | 0)) {
            tmp$ret$1 = element;
            break $l$block;
          }
        }
         while (!(element === last));
      tmp$ret$1 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$1;
    tmp_0.feierSticker_1 = tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
    $this.feierSeit_1 = $this.zeit_1;
    Klang_getInstance().ding_oqffam_k$();
    $this.app_1.sag_7pp3ev_k$('Geschafft!', $this.feierSticker_1 >= 0 ? 'Du bekommst einen neuen Sticker: ' + get_STICKER().get_c1px32_k$($this.feierSticker_1).name_1 + '!' : $this.feierSterne_1 === 1 ? 'Du bekommst einen Stern.' : 'Du bekommst ' + $this.feierSterne_1 + ' Sterne.', get_AKZENT(), new Long(500, 0));
  }
  function maleAuswahl($this, g) {
    karte(g, 16.0, 100.0, 1568.0, 700.0, 26, c(16776178));
    text(g, 'Was m\xF6chtest du spielen?', 800, 100.0 + 86, 38, get_TINTE(), true, 1);
    var gruende = listOf_0([c(15197183), c(14086399), c(16774084), c(14677464), c(16769263), c(16771025), c(14087415), c(15852543), c(16774084), c(16769246), c(14677464), c(14086399), c(16769263)]);
    var iterator = $this.spiele_1.iterator_jk1svi_k$();
    var index = 0;
    while (iterator.hasNext_bitz1p_k$()) {
      var i = index;
      index = index + 1 | 0;
      var s = iterator.next_20eer_k$();
      var f = $this.menueFeld_vdrbjv_k$(i);
      kasten(g, f.x_1, f.y_1 + 6, f.width_1, f.height_1, 28, c(8018990, 40));
      kasten(g, f.x_1, f.y_1, f.width_1, f.height_1, 28, gruende.get_c1px32_k$(i % gruende.get_size_woubt6_k$() | 0), get_TINTE(), 3.0);
      var alt = g.get_clip_wok5uh_k$();
      g.clip_dwodkh_k$(Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(f.x_1 + 4, f.y_1 + 4, f.width_1 - 8, f.height_1 - 62));
      var tmp3 = f.get_centerX_c9mbwa_k$();
      var tmp4 = f.y_1 + (f.height_1 - 46) / 2;
      // Inline function 'kotlin.math.min' call
      var b = (f.height_1 - 64) / 190;
      // Inline function 'lokal' call
      var massstab = Math.min(1.5, b);
      var alt_0 = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(tmp3), numberToDouble(tmp4));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(massstab === 1.0)) {
        g.scale_sr20cm_k$(massstab, massstab);
      }
      // Inline function 'Spielwiese.maleAuswahl.<anonymous>' call
      s.vorschau_qhr6wk_k$(g);
      g.set_transform_jqh5mt_k$(alt_0);
      g.set_clip_sfio55_k$(alt);
      text(g, s.get_name_woqyms_k$(), f.get_centerX_c9mbwa_k$(), f.y_1 + f.height_1 - 24, f.height_1 > 400 ? 28 : f.height_1 > 250 ? 24 : 20, get_TINTE(), true, 1, numberToInt(f.width_1) - 30 | 0);
      var tmp = Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(f.x_1, f.y_1, f.width_1, f.height_1, 56.0, 56.0);
      $this.app_1.knopf_azykd7_k$(tmp, Spielwiese$maleAuswahl$lambda($this, s));
    }
  }
  function wKnopf($this, g, x, y, b, h, name, grund, aktion) {
    kasten(g, x, y + 4, b, h, h / 2, c(1774656, 40));
    kasten(g, x, y, b, h, h / 2, grund);
    text(g, name, x + b / 2, y + h / 2 + 7, 20, c(3813240), true, 1, numberToInt(b - 28));
    $this.app_1.knopf_azykd7_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(x, y, b, h, h, h), aktion);
  }
  function maleLeiste($this, g) {
    karte(g, 16, 816, 984, 124);
    var s = $this.aktiv_1;
    if (s == null) {
      text(g, 'Such dir ein Spiel aus!', 48, 870, 28, get_TINTE());
      var tmp0 = numberRangeToNumber(8, 15);
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var inductionVariable = tmp0.first_1;
        var last = tmp0.last_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'Spielwiese.maleLeiste.<anonymous>' call
            var it = element;
            if (!$this.freigeschaltet_rotoq_k$(it)) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
           while (!(element === last));
        tmp$ret$1 = null;
      }
      var naechster = tmp$ret$1;
      var tmp;
      if (naechster == null) {
        tmp = 'Du hast alle Belohnungs-Sticker gewonnen!';
      } else {
        var fehlen = get_BELOHNUNG_AB().get_c1px32_k$(naechster - 8 | 0) - $this.sterne_1 | 0;
        tmp = 'Noch ' + fehlen + ' ' + (fehlen === 1 ? 'Stern' : 'Sterne') + ' bis zum Sticker \u201E' + get_STICKER().get_c1px32_k$(naechster).name_1 + '\u201C.';
      }
      text(g, tmp, 48, 906, 19, get_TINTE_HELL(), false, 0, 680);
    } else {
      var tmp_0 = c(15591423);
      wKnopf($this, g, 36.0, 846.0, 214.0, 64.0, 'Spielewiese', tmp_0, Spielwiese$maleLeiste$lambda($this));
      if (s.get_stufen_jnrnc4_k$().get_size_woubt6_k$() > 1) {
        var tmp_1 = 'Stufe: ' + s.get_stufen_jnrnc4_k$().get_c1px32_k$(s.stufe_1);
        var tmp_2 = c(16774072);
        wKnopf($this, g, 264.0, 846.0, 240.0, 64.0, tmp_1, tmp_2, Spielwiese$maleLeiste$lambda_0(s, $this));
      }
      var tmp_3 = c(14677464);
      wKnopf($this, g, 518.0, 846.0, 214.0, 64.0, 'Neu starten', tmp_3, Spielwiese$maleLeiste$lambda_1($this, s));
    }
    form(g, stern(852.0, 876.0, 34.0, 15.0), c(16761095), get_TINTE(), 3.0);
    text(g, $this.sterne_1.toString(), 898, 892, 40, get_TINTE());
  }
  function maleFeier($this, g) {
    // Inline function 'kotlin.Long.div' call
    var t = $this.zeit_1.minus_eruey4_k$($this.feierSeit_1).toDouble_ygsx0s_k$() / 1000.0;
    var alt = g.get_clip_wok5uh_k$();
    g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(16.0, 100.0, 1568.0, 700.0, 52.0, 52.0));
    g.set_color_rdzxj6_k$(c(1774656, 110));
    g.fill_miyyos_k$(Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(16.0, 100.0, 1568.0, 700.0));
    var z = Random_1(7);
    var farben = listOf_0([c(16734815), c(16765503), c(4054167), c(5227511), c(11766015), c(16748465)]);
    var inductionVariable = 0;
    if (inductionVariable < 80)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var x0 = 16.0 + z.nextDouble_s2xvfg_k$() * 1568.0;
        var tempo = 130 + z.nextDouble_s2xvfg_k$() * 170;
        var versatz = z.nextDouble_s2xvfg_k$() * (700.0 + 60);
        var phase = z.nextDouble_s2xvfg_k$() * 6.28;
        var y = 100.0 - 30 + (tempo * t + versatz) % (700.0 + 60);
        // Inline function 'kotlin.math.sin' call
        var x = t * 2 + phase;
        var tmp4 = x0 + 24 * Math.sin(x);
        // Inline function 'lokal' call
        var grad = gradmass(t * 3 + phase);
        var alt_0 = g.get_transform_px941v_k$();
        g.translate_cys4vy_k$(numberToDouble(tmp4), numberToDouble(y));
        if (!(grad === 0.0)) {
          g.rotate_9kbnph_k$(bogenmass(grad));
        }
        if (!(1.0 === 1.0)) {
          g.scale_sr20cm_k$(1.0, 1.0);
        }
        // Inline function 'Spielwiese.maleFeier.<anonymous>' call
        kasten(g, -7, -4, 14, 8, 2, farben.get_c1px32_k$(i % farben.get_size_woubt6_k$() | 0));
        g.set_transform_jqh5mt_k$(alt_0);
      }
       while (inductionVariable < 80);
    g.set_clip_sfio55_k$(alt);
    var cx = 16.0 + 1568.0 / 2;
    var oben = 100.0 + 110;
    karte(g, cx - 390, oben, 780.0, 470.0, 34, get_PAPIER());
    text(g, 'Geschafft!', cx, oben + 86, 58, get_AKZENT(), true, 1);
    var inductionVariable_0 = 0;
    var last = $this.feierSterne_1;
    if (inductionVariable_0 < last)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'kotlin.math.max' call
        var b = t * 3 - i_0 * 0.6;
        // Inline function 'kotlin.math.min' call
        var b_0 = Math.max(0.0, b);
        var wachs = Math.min(1.0, b_0);
        var sx = cx + (i_0 - ($this.feierSterne_1 - 1 | 0) / 2.0) * 110;
        form(g, stern(sx, oben + 176, 50.0 * wachs, 22.0 * wachs), c(16761095), get_TINTE(), 3.5);
      }
       while (inductionVariable_0 < last);
    if ($this.feierSticker_1 >= 0) {
      kreis(g, cx - 250, oben + 296, 50, get_WEISS(), c(15786696), 3.0);
      sticker(g, $this.feierSticker_1, cx - 250, oben + 296, 1.25);
      text(g, 'Neuer Sticker: ' + get_STICKER().get_c1px32_k$($this.feierSticker_1).name_1 + '!', cx - 180, oben + 290, 28, get_TINTE(), true, 0, 520);
      text(g, 'Beim Malen: zweimal auf \u201ESticker\u201C tippen.', cx - 180, oben + 322, 19, get_TINTE_HELL(), false, 0, 520);
    } else {
      text(g, 'Du hast jetzt ' + $this.sterne_1 + ' ' + ($this.sterne_1 === 1 ? 'Stern' : 'Sterne') + '.', cx, oben + 300, 28, get_TINTE(), true, 1);
    }
    var tmp0_safe_receiver = $this.aktiv_1;
    var extra = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_feierKnopf_e9c9l8_k$();
    if (extra == null) {
      var tmp = cx - 270;
      var tmp_0 = oben + 368;
      var tmp_1 = c(16765503);
      wKnopf($this, g, tmp, tmp_0, 250.0, 70.0, 'Noch mal', tmp_1, Spielwiese$maleFeier$lambda($this));
      var tmp_2 = cx + 20;
      var tmp_3 = oben + 368;
      var tmp_4 = c(15591423);
      wKnopf($this, g, tmp_2, tmp_3, 250.0, 70.0, 'Spielewiese', tmp_4, Spielwiese$maleFeier$lambda_0($this));
    } else {
      var tmp_5 = cx - 350;
      var tmp_6 = oben + 368;
      var tmp_7 = c(12185800);
      wKnopf($this, g, tmp_5, tmp_6, 220.0, 70.0, extra.first_1, tmp_7, Spielwiese$maleFeier$lambda_1($this, extra));
      var tmp_8 = cx - 110;
      var tmp_9 = oben + 368;
      var tmp_10 = c(16765503);
      wKnopf($this, g, tmp_8, tmp_9, 220.0, 70.0, 'Noch mal', tmp_10, Spielwiese$maleFeier$lambda_2($this));
      var tmp_11 = cx + 130;
      var tmp_12 = oben + 368;
      var tmp_13 = c(15591423);
      wKnopf($this, g, tmp_11, tmp_12, 220.0, 70.0, 'Spielewiese', tmp_13, Spielwiese$maleFeier$lambda_3($this));
    }
  }
  function Spielwiese$maleAuswahl$lambda(this$0, $s) {
    return () => {
      this$0.oeffne_jprh5v_k$($s);
      return Unit_instance;
    };
  }
  function Spielwiese$maleLeiste$lambda(this$0) {
    return () => {
      this$0.betreten_ls8gqf_k$();
      return Unit_instance;
    };
  }
  function Spielwiese$maleLeiste$lambda_0($s, this$0) {
    return () => {
      $s.stufe_1 = ($s.stufe_1 + 1 | 0) % $s.get_stufen_jnrnc4_k$().get_size_woubt6_k$() | 0;
      this$0.feierSeit_1 = new Long(-1, -1);
      this$0.feierUm_1 = new Long(-1, -1);
      $s.stufeGeaendert_pss3is_k$();
      return Unit_instance;
    };
  }
  function Spielwiese$maleLeiste$lambda_1(this$0, $s) {
    return () => {
      this$0.feierSeit_1 = new Long(-1, -1);
      this$0.feierUm_1 = new Long(-1, -1);
      $s.start_fyv442_k$();
      return Unit_instance;
    };
  }
  function Spielwiese$maleFeier$lambda(this$0) {
    return () => {
      this$0.feierSeit_1 = new Long(-1, -1);
      var tmp0_safe_receiver = this$0.aktiv_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.start_fyv442_k$();
      }
      return Unit_instance;
    };
  }
  function Spielwiese$maleFeier$lambda_0(this$0) {
    return () => {
      this$0.betreten_ls8gqf_k$();
      return Unit_instance;
    };
  }
  function Spielwiese$maleFeier$lambda_1(this$0, $extra) {
    return () => {
      this$0.feierSeit_1 = new Long(-1, -1);
      $extra.second_1();
      return Unit_instance;
    };
  }
  function Spielwiese$maleFeier$lambda_2(this$0) {
    return () => {
      this$0.feierSeit_1 = new Long(-1, -1);
      var tmp0_safe_receiver = this$0.aktiv_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.start_fyv442_k$();
      }
      return Unit_instance;
    };
  }
  function Spielwiese$maleFeier$lambda_3(this$0) {
    return () => {
      this$0.betreten_ls8gqf_k$();
      return Unit_instance;
    };
  }
  function motivName($this, m) {
    return m < 100 ? get_TIERE().get_c1px32_k$(m).name_1 : get_STICKER().get_c1px32_k$(m - 100 | 0).name_1;
  }
  function zudecken($this) {
    var _iterator__ex2g4s = listOf_0([$this.erste_1, $this.zweite_1]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var j = _iterator__ex2g4s.next_20eer_k$();
      if (j >= 0) {
        $this.karten_1.get_c1px32_k$(j).offen_1 = false;
        $this.karten_1.get_c1px32_k$(j).drehSeit_1 = $this.w_1.zeit_1;
      }
    }
    $this.erste_1 = -1;
    $this.zweite_1 = -1;
    $this.zudeckenUm_1 = new Long(-1, -1);
  }
  function maleMotiv($this, g, m, s) {
    if (m < 100) {
      tier(g, m, 0, 0, s);
    } else {
      sticker(g, m - 100 | 0, 0, 0, s);
    }
  }
  function _get_farben__jyh3sn($this) {
    return $this.stufe_1 === 0 ? $this.farbenLeicht_1 : $this.farbenSchwer_1;
  }
  function neueFarbe($this) {
    var tmp = $this;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = _get_farben__jyh3sn($this);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      // Inline function 'Ballons.neueFarbe.<anonymous>' call
      if (!(element === $this.ziel_1)) {
        destination.add_utx5q5_k$(element);
      }
    }
    // Inline function 'kotlin.let' call
    // Inline function 'Ballons.neueFarbe.<anonymous>' call
    tmp.ziel_1 = destination.get_c1px32_k$($this.w_1.zufall_1.nextInt_kn2qxo_k$(destination.get_size_woubt6_k$()));
    $this.getroffen_1 = 0;
    $this.hilfe_qhdlc6_k$();
  }
  function neuerBallon($this, y) {
    var z = $this.w_1.zufall_1;
    var tmp0 = $this.ballons_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.isEmpty_y1axqb_k$();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        // Inline function 'Ballons.neuerBallon.<anonymous>' call
        if (element.farbe_1 === $this.ziel_1 && element.geplatztSeit_1.compareTo_222nlo_k$(new Long(0, 0)) < 0 && element.y_1 > 100.0 + 150) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    var gibtZiel = tmp$ret$0;
    var farbe = $this.ziel_1 >= 0 && (!gibtZiel || z.nextDouble_s2xvfg_k$() < 0.4) ? $this.ziel_1 : _get_farben__jyh3sn($this).get_c1px32_k$(z.nextInt_kn2qxo_k$(_get_farben__jyh3sn($this).get_size_woubt6_k$()));
    var tempo = $this.stufe_1 === 0 ? 55 + z.nextDouble_s2xvfg_k$() * 30 : 80 + z.nextDouble_s2xvfg_k$() * 45;
    $this.ballons_1.add_utx5q5_k$(new Ballon(16.0 + 90 + z.nextDouble_s2xvfg_k$() * (1568.0 - 180), y, tempo, farbe, z.nextDouble_s2xvfg_k$() * 6.28, 50 + z.nextDouble_s2xvfg_k$() * 12));
  }
  function maleBallon($this, g, r, farbe) {
    var schnur = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
    schnur.moveTo_ltzpwk_k$(0.0, r + 9);
    schnur.quadTo_w4y8r6_k$(12.0, r + 40, 0.0, r + 72);
    form(g, schnur, null, get_TINTE(), 2.0);
    oval(g, 0, 0, r * 0.85, r, farbe, get_TINTE(), 3.0);
    form(g, pfad([-6, r - 1, 6, r - 1, 0, r + 10]), farbe, get_TINTE(), 2.4);
    oval(g, -r * 0.32, -r * 0.42, r * 0.15, r * 0.26, c(16777215, 160));
  }
  function Ballons$tick$lambda(this$0) {
    return (it) => it.y_1 < 100.0 - 110 || (it.geplatztSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0 && this$0.w_1.zeit_1.minus_eruey4_k$(it.geplatztSeit_1).compareTo_222nlo_k$(new Long(380, 0)) > 0);
  }
  function neueRunde($this, erste) {
    var z = $this.w_1.zufall_1;
    var tmp = $this;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = numberRangeToNumber(0, 7);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    var inductionVariable = tmp0.first_1;
    var last = tmp0.last_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'Tierstimmen.neueRunde.<anonymous>' call
        if (!(element === $this.letztes_1)) {
          destination.add_utx5q5_k$(element);
        }
      }
       while (!(element === last));
    // Inline function 'kotlin.let' call
    // Inline function 'Tierstimmen.neueRunde.<anonymous>' call
    tmp.richtig_1 = destination.get_c1px32_k$(z.nextInt_kn2qxo_k$(destination.get_size_woubt6_k$()));
    $this.letztes_1 = $this.richtig_1;
    var anzahl = $this.stufe_1 === 0 ? 3 : 5;
    var tmp_0 = $this;
    // Inline function 'kotlin.collections.filter' call
    var tmp0_0 = numberRangeToNumber(0, 7);
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    var inductionVariable_0 = tmp0_0.first_1;
    var last_0 = tmp0_0.last_1;
    if (inductionVariable_0 <= last_0)
      do {
        var element_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'Tierstimmen.neueRunde.<anonymous>' call
        if (!(element_0 === $this.richtig_1)) {
          destination_0.add_utx5q5_k$(element_0);
        }
      }
       while (!(element_0 === last_0));
    tmp_0.wahl_1 = shuffled_0(plus(take(shuffled_0(destination_0, z), anzahl - 1 | 0), $this.richtig_1), z);
    $this.richtigSeit_1 = new Long(-1, -1);
    $this.weiterUm_1 = new Long(-1, -1);
    $this.falschSeit_1.clear_j9egeb_k$();
    $this.hinweis_1 = !$this.w_1.app_1.sprechen_1;
    Klang_getInstance().tier_morhwm_k$($this.richtig_1);
    $this.w_1.app_1.sag_7pp3ev_k$('Wer macht so?', erste ? 'H\xF6r gut zu und tipp auf das richtige Tier.' : 'H\xF6r gut zu!', get_AKZENT(), new Long(750, 0));
  }
  function Puzzle$Companion$szenen$delegate$lambda() {
    // Inline function 'kotlin.collections.map' call
    var this_0 = numberRangeToNumber(0, 2);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.first_1;
    var last = this_0.last_1;
    if (inductionVariable <= last)
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'Companion.szenen$delegate.<anonymous>.<anonymous>' call
        var nr = item;
        var b = new BufferedImage(numberToInt(780.0), numberToInt(489.0), 1);
        var g = b.createGraphics_gx8crr_k$();
        schoen(g);
        g.scale_sr20cm_k$(780.0 / 1116, 489.0 / 700);
        switch (nr) {
          case 0:
            welt(g, 1);
            sticker(g, 7, 540, 250, 4.4);
            sticker(g, 4, 320, 480, 3.6);
            sticker(g, 3, 850, 430, 3.8);
            sticker(g, 2, 560, 600, 1.8);
            sticker(g, 2, 680, 630, 1.4);
            tier(g, 5, 1010, 590, 2.0);
            break;
          case 1:
            welt(g, 2);
            sticker(g, 10, 480, 190, 2.6);
            sticker(g, 6, 240, 610, 1.9);
            sticker(g, 11, 520, 610, 2.0);
            tier(g, 6, 380, 590, 2.2);
            tier(g, 2, 960, 520, 2.4);
            break;
          default:
            welt(g, 3);
            // Inline function 'lokal' call

            var alt = g.get_transform_px941v_k$();
            g.translate_cys4vy_k$(numberToDouble(560), numberToDouble(340));
            if (!(28.0 === 0.0)) {
              g.rotate_9kbnph_k$(bogenmass(28.0));
            }

            if (!(4.6 === 1.0)) {
              g.scale_sr20cm_k$(4.6, 4.6);
            }

            // Inline function 'Companion.szenen$delegate.<anonymous>.<anonymous>.<anonymous>' call

            sticker(g, 9, 0, 0, 1.0);
            g.set_transform_jqh5mt_k$(alt);
            sticker(g, 6, 330, 500, 2.0);
            sticker(g, 6, 1010, 420, 1.3);
            sticker(g, 14, 700, 600, 1.4);
            break;
        }
        g.dispose_3nnxhr_k$();
        destination.add_utx5q5_k$(b);
      }
       while (!(item === last));
    return destination;
  }
  var Companion_instance_16;
  function Companion_getInstance_16() {
    if (Companion_instance_16 === VOID)
      new Companion_16();
    return Companion_instance_16;
  }
  function mische($this) {
    $this.phase_1 = 1;
    $this.griff_1 = null;
    var z = $this.w_1.zufall_1;
    var tmp = $this;
    // Inline function 'kotlin.collections.map' call
    var this_0 = until(0, imul($this.get_n_1mhr5x_k$(), $this.get_n_1mhr5x_k$()));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.first_1;
    var last = this_0.last_1;
    if (inductionVariable <= last)
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'Puzzle.mische.<anonymous>' call
        var i = item;
        var tmp$ret$0 = new Teil(i % $this.get_n_1mhr5x_k$() | 0, i / $this.get_n_1mhr5x_k$() | 0, 16.0 + 880 + z.nextDouble_s2xvfg_k$() * (1568.0 - 880 - 30 - $this.get_teilB_iz0apx_k$()), 100.0 + 40 + z.nextDouble_s2xvfg_k$() * (700.0 - 70 - $this.get_teilH_iz0aq3_k$()));
        destination.add_utx5q5_k$(tmp$ret$0);
      }
       while (!(item === last));
    tmp.teile_1 = ArrayList.new_kotlin_collections_ArrayList_nk3udn_k$(shuffled_0(destination, z));
    $this.hilfe_qhdlc6_k$();
  }
  function maleTeil($this, g, t, b) {
    var alt = g.get_clip_wok5uh_k$();
    g.clip_dwodkh_k$(Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(t.x_1, t.y_1, $this.get_teilB_iz0apx_k$(), $this.get_teilH_iz0aq3_k$()));
    g.drawImage_5avw6y_k$(b, Companion_instance_14.getTranslateInstance_5kljnx_k$(t.x_1 - t.spalte_1 * $this.get_teilB_iz0apx_k$(), t.y_1 - t.zeile_1 * $this.get_teilH_iz0aq3_k$()), null);
    g.set_clip_sfio55_k$(alt);
  }
  function Puzzle$start$lambda($eigene, $i, this$0) {
    return (voll) => {
      var tmp;
      if (!(voll == null)) {
        var b = new BufferedImage(numberToInt(780.0), numberToInt(489.0), 1);
        var g = b.createGraphics_gx8crr_k$();
        schoen(g);
        g.drawImage_623t7i_k$(voll, 0, 0, numberToInt(780.0), numberToInt(489.0), null);
        g.dispose_3nnxhr_k$();
        $eigene[$i] = b;
        var tmp_0;
        if (this$0.phase_1 === 0) {
          this$0.auswahl_1 = plus_0(filterNotNull($eigene), Companion_getInstance_16().get_szenen_jqsd1e_k$());
          this$0.w_1.app_1.host_1.neuZeichnen_2f2kta_k$();
          tmp_0 = Unit_instance;
        }
        tmp = tmp_0;
      }
      return Unit_instance;
    };
  }
  function szenen$factory() {
    return getPropertyCallableRef('szenen', 1, KProperty1, (receiver) => receiver.get_szenen_jqsd1e_k$(), null);
  }
  function get_schattenBilder() {
    _init_properties_Spiele2_kt__kbxse();
    return schattenBilder;
  }
  var schattenBilder;
  function get_PUNKTE_LEICHT() {
    _init_properties_Spiele2_kt__kbxse();
    return PUNKTE_LEICHT;
  }
  var PUNKTE_LEICHT;
  function get_PUNKTE_SCHWER() {
    _init_properties_Spiele2_kt__kbxse();
    return PUNKTE_SCHWER;
  }
  var PUNKTE_SCHWER;
  function get_MODELLE() {
    _init_properties_Spiele2_kt__kbxse();
    return MODELLE;
  }
  var MODELLE;
  function get_HUETE() {
    _init_properties_Spiele2_kt__kbxse();
    return HUETE;
  }
  var HUETE;
  function get_BRILLEN() {
    _init_properties_Spiele2_kt__kbxse();
    return BRILLEN;
  }
  var BRILLEN;
  function get_HALSSCHMUCK() {
    _init_properties_Spiele2_kt__kbxse();
    return HALSSCHMUCK;
  }
  var HALSSCHMUCK;
  function wiesenGrund(_this__u8e3s4) {
    _init_properties_Spiele2_kt__kbxse();
    _this__u8e3s4.set_color_rdzxj6_k$(c(13626367));
    _this__u8e3s4.fill_miyyos_k$(Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(16.0, 100.0, 1568.0, 700.0));
    var inductionVariable = 0;
    if (inductionVariable < 12)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = 2 * 3.141592653589793 * i / 12;
        var tmp = 16.0 + 1420;
        // Inline function 'kotlin.math.cos' call
        var tmp_0 = tmp + 66 * Math.cos(a);
        var tmp_1 = 100.0 + 110;
        // Inline function 'kotlin.math.sin' call
        var tmp_2 = tmp_1 + 66 * Math.sin(a);
        var tmp_3 = 16.0 + 1420;
        // Inline function 'kotlin.math.cos' call
        var tmp_4 = tmp_3 + 86 * Math.cos(a);
        var tmp_5 = 100.0 + 110;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        linie(_this__u8e3s4, tmp_0, tmp_2, tmp_4, tmp_5 + 86 * tmp$ret$3, c(16763196), 7.0);
      }
       while (inductionVariable < 12);
    kreis(_this__u8e3s4, 16.0 + 1420, 100.0 + 110, 52, c(16767053));
    var _iterator__ex2g4s = listOf_0([to(260.0, 150.0), to(760.0, 120.0), to(1120.0, 210.0)]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
      var wx = _destruct__k2r9zo.component1_7eebsc_k$();
      var wy = _destruct__k2r9zo.component2_7eebsb_k$();
      form(_this__u8e3s4, wolkenForm(70.0).createTransformedArea_qcgt42_k$(Companion_instance_14.getTranslateInstance_5kljnx_k$(16.0 + wx, 100.0 + wy)), get_WEISS(), null);
    }
    oval(_this__u8e3s4, 16.0 + 380, 100.0 + 760, 900, 470, c(10869894));
    oval(_this__u8e3s4, 16.0 + 1200, 100.0 + 800, 860, 480, c(8176732));
  }
  function maleDeckung($this, g, art) {
    switch (art) {
      case 0:
        kasten(g, -96, 62, 192, 92, 30, c(4431943), get_TINTE(), 3.0);
        form(g, wolkenForm(112.0).createTransformedArea_qcgt42_k$(Companion_instance_14.getTranslateInstance_5kljnx_k$(0.0, 70.0)), c(4431943), get_TINTE(), 3.0);
        kasten(g, -90, 92, 180, 56, 26, c(4431943));
        var _iterator__ex2g4s = listOf_0([to(-58, 62), to(-10, 34), to(44, 70), to(12, 104), to(-48, 112), to(66, 118)]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
          var bx = _destruct__k2r9zo.component1_7eebsc_k$();
          var by = _destruct__k2r9zo.component2_7eebsb_k$();
          oval(g, bx, by, 11, 7, c(6732650));
        }

        break;
      case 1:
        oval(g, 0, 86, 118, 86, c(11583173), get_TINTE(), 3.0);
        oval(g, -40, 46, 26, 14, c(13621468));
        form(g, pfad([30, 40, 46, 70, 36, 96], false), null, c(7901340), 3.0);
        break;
      case 2:
        var inductionVariable = -2;
        if (inductionVariable <= 2)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var l = i * 44.0 - 21;
            form(g, pfad([l, 22, l + 21, 0, l + 42, 22, l + 42, 156, l, 156]), c(14727034), get_TINTE(), 3.0);
          }
           while (inductionVariable <= 2);
        kasten(g, -112, 54, 224, 16, 4, c(13211482), get_TINTE(), 2.5);
        kasten(g, -112, 112, 224, 16, 4, c(13211482), get_TINTE(), 2.5);
        break;
      default:
        kasten(g, -106, 0, 212, 150, 8, c(14262622), get_TINTE(), 3.0);
        kasten(g, -106, 0, 212, 26, 6, c(12880453), get_TINTE(), 3.0);
        var _iterator__ex2g4s_0 = listOf_0([-36, 36]).iterator_jk1svi_k$();
        while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
          var lx = _iterator__ex2g4s_0.next_20eer_k$();
          linie(g, lx, 28, lx, 148, c(11105327), 3.0);
        }

        form(g, stern(0.0, 90.0, 24.0, 10.5), c(16765503), get_TINTE(), 2.5);
        break;
    }
  }
  function schattenBild(tier_0) {
    _init_properties_Spiele2_kt__kbxse();
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = get_schattenBilder();
    var value = this_0.get_wei43m_k$(tier_0);
    var tmp;
    if (value == null) {
      // Inline function 'schattenBild.<anonymous>' call
      var b = new BufferedImage(256, 256, 2);
      var g = b.createGraphics_gx8crr_k$();
      schoen(g);
      g.translate_8uwxz6_k$(128, 128);
      g.scale_sr20cm_k$(3.2, 3.2);
      tier(g, tier_0, 0, 0, 1.0);
      g.dispose_3nnxhr_k$();
      var pix = pixelLesen(b);
      var inductionVariable = 0;
      var last = pix.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          pix[i] = pix[i] & -16777216 | 3814736;
        }
         while (inductionVariable <= last);
      pixelSchreiben(b, pix);
      var answer = b;
      this_0.put_4fpzoq_k$(tier_0, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function fliege($this, s, nachX, nachY) {
    s.flugSeit_1 = $this.w_1.zeit_1;
    s.vonX_1 = s.x_1;
    s.vonY_1 = s.y_1;
    s.nachX_1 = nachX;
    s.nachY_1 = nachY;
  }
  function Schatten$male$lambda(this$0) {
    return (a, b) => {
      // Inline function 'kotlin.comparisons.compareValuesBy' call
      // Inline function 'Schatten.male.<anonymous>' call
      var tmp = a === this$0.griff_1 ? 2 : a.fest_1 ? 0 : 1;
      // Inline function 'Schatten.male.<anonymous>' call
      var tmp$ret$1 = b === this$0.griff_1 ? 2 : b.fest_1 ? 0 : 1;
      return compareValues(tmp, tmp$ret$1);
    };
  }
  function pb(name, farbe, p) {
    _init_properties_Spiele2_kt__kbxse();
    var tmp = c(farbe);
    // Inline function 'kotlin.collections.map' call
    var this_0 = step(get_indices(p), 2);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.first_1;
    var last = this_0.last_1;
    var step_0 = this_0.step_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        // Inline function 'pb.<anonymous>' call
        var it = item;
        var tmp$ret$0 = new Pair(p[it], p[it + 1 | 0]);
        destination.add_utx5q5_k$(tmp$ret$0);
      }
       while (!(item === last));
    return new PunkteBild(name, tmp, destination);
  }
  function pruefe($this, x, y, getippt) {
    if ($this.fertigSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0)
      return Unit_instance;
    var tmp0 = get_indices_0($this.bild_1.punkte_1);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = tmp0.iterator_jk1svi_k$();
      if (!iterator.hasNext_bitz1p_k$()) {
        tmp$ret$0 = null;
        break $l$block_0;
      }
      var minElem = iterator.next_20eer_k$();
      if (!iterator.hasNext_bitz1p_k$()) {
        tmp$ret$0 = minElem;
        break $l$block_0;
      }
      // Inline function 'Punkte.pruefe.<anonymous>' call
      var it = minElem;
      var tmp0_0 = x - $this.ort_a4n5tz_k$(it).first_1;
      // Inline function 'kotlin.math.hypot' call
      var y_0 = y - $this.ort_a4n5tz_k$(it).second_1;
      var minValue = hypot(tmp0_0, y_0);
      do {
        var e = iterator.next_20eer_k$();
        // Inline function 'Punkte.pruefe.<anonymous>' call
        var tmp0_1 = x - $this.ort_a4n5tz_k$(e).first_1;
        // Inline function 'kotlin.math.hypot' call
        var y_1 = y - $this.ort_a4n5tz_k$(e).second_1;
        var v = hypot(tmp0_1, y_1);
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.hasNext_bitz1p_k$());
      tmp$ret$0 = minElem;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var i = tmp;
    var tmp3 = x - $this.ort_a4n5tz_k$(i).first_1;
    // Inline function 'kotlin.math.hypot' call
    var y_2 = y - $this.ort_a4n5tz_k$(i).second_1;
    if (hypot(tmp3, y_2) > 38)
      return Unit_instance;
    if (i === $this.naechster_1) {
      $this.naechster_1 = $this.naechster_1 + 1 | 0;
      Klang_getInstance().plop_fm1lvx_k$();
      if ($this.naechster_1 === $this.bild_1.punkte_1.get_size_woubt6_k$()) {
        $this.fertigSeit_1 = $this.w_1.zeit_1;
        Klang_getInstance().glitzer_dmx3i1_k$();
        $this.w_1.app_1.sag_7pp3ev_k$('Fertig!', 'Das ist ' + $this.bild_1.name_1 + '.', get_AKZENT(), new Long(300, 0));
        $this.w_1.geschafft_dcv0rr_k$(new Long(2000, 0));
      } else {
        $this.w_1.app_1.sag$default_1sotp3_k$(get_ZAHLWORT().get_c1px32_k$($this.naechster_1), 'Und jetzt die ' + ($this.naechster_1 + 1 | 0) + '.');
      }
    } else if (getippt && i > $this.naechster_1) {
      var tmp5 = $this.falschSeit_1;
      // Inline function 'kotlin.collections.set' call
      var value = $this.w_1.zeit_1;
      tmp5.put_4fpzoq_k$(i, value);
      $this.w_1.app_1.sag$default_1sotp3_k$('Das ist die ' + (i + 1 | 0) + '.', 'Such die ' + ($this.naechster_1 + 1 | 0) + '.');
    }
  }
  function Punkte$_get_feierKnopf_$lambda$lambda_49cmoh($b) {
    return (g) => {
      var umriss = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
      var iterator = $b.punkte_1.iterator_jk1svi_k$();
      var index = 0;
      while (iterator.hasNext_bitz1p_k$()) {
        var i = index;
        index = index + 1 | 0;
        var p = iterator.next_20eer_k$();
        var x = 1116 / 2.0 - 280 + p.first_1 * 5.6;
        var y = 700 / 2.0 - 280 + p.second_1 * 5.6;
        if (i === 0) {
          umriss.moveTo_ltzpwk_k$(x, y);
        } else {
          umriss.lineTo_a1jkg1_k$(x, y);
        }
      }
      umriss.closePath_hm2tg3_k$();
      form(g, umriss, get_WEISS(), get_TINTE(), 8.0);
      return Unit_instance;
    };
  }
  function Punkte$_get_feierKnopf_$lambda_jia2fu(this$0) {
    return () => {
      var b = this$0.bild_1;
      this$0.w_1.app_1.ausmalen_tcu8uu_k$(Punkte$_get_feierKnopf_$lambda$lambda_49cmoh(b));
      return Unit_instance;
    };
  }
  function hut(_this__u8e3s4, nr) {
    _init_properties_Spiele2_kt__kbxse();
    switch (nr) {
      case 0:
        form(_this__u8e3s4, pfad([-22, 0, -25, -24, -11, -11, 0, -28, 11, -11, 25, -24, 22, 0]), c(16761095), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, -22, -5, 44, 7, 2, c(16752640), get_TINTE(), 2.0);
        kreis(_this__u8e3s4, -25, -25, 3, c(15022389), get_TINTE(), 1.2);
        kreis(_this__u8e3s4, 0, -29, 3, c(2001125), get_TINTE(), 1.2);
        kreis(_this__u8e3s4, 25, -25, 3, c(4431943), get_TINTE(), 1.2);
        break;
      case 1:
        kasten(_this__u8e3s4, -17, -38, 34, 36, 3, c(3622735), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, -17, -14, 34, 8, 0, c(15022389), get_TINTE(), 1.5);
        kasten(_this__u8e3s4, -27, -5, 54, 8, 4, c(3622735), get_TINTE(), 2.0);
        break;
      case 2:
        form(_this__u8e3s4, pfad([-18, 0, 0, -42, 18, 0]), c(15753874), get_TINTE(), 2.0);
        linie(_this__u8e3s4, -11, -14, 9, -22, c(16774557), 4.0);
        linie(_this__u8e3s4, -5, -30, 4, -33, c(16774557), 4.0);
        linie(_this__u8e3s4, -15, -3, 15, -9, c(5227511), 4.0);
        form(_this__u8e3s4, pfad([-18, 0, 0, -42, 18, 0]), null, get_TINTE(), 2.0);
        kreis(_this__u8e3s4, 0, -43, 6, c(16765503), get_TINTE(), 1.8);
        break;
      case 3:
        var umriss = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
        umriss.moveTo_ltzpwk_k$(-32.0, 0.0);
        umriss.quadTo_w4y8r6_k$(-22.0, -16.0, -12.0, -10.0);
        umriss.quadTo_w4y8r6_k$(0.0, -40.0, 12.0, -10.0);
        umriss.quadTo_w4y8r6_k$(22.0, -16.0, 32.0, 0.0);
        umriss.closePath_hm2tg3_k$();
        form(_this__u8e3s4, umriss, c(2503224), get_TINTE(), 2.0);
        kreis(_this__u8e3s4, 0, -14, 5, get_WEISS());
        linie(_this__u8e3s4, -6, -6, 6, -1, get_WEISS(), 2.2);
        linie(_this__u8e3s4, 6, -6, -6, -1, get_WEISS(), 2.2);
        break;
      case 4:
        form(_this__u8e3s4, Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-22.0, -30.0, 44.0, 52.0, 0.0, 180.0, 1), c(15022389), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, -24, -8, 48, 10, 5, get_WEISS(), get_TINTE(), 2.0);
        kreis(_this__u8e3s4, 0, -32, 7, get_WEISS(), get_TINTE(), 2.0);
        break;
      default:
        _this__u8e3s4.set_color_rdzxj6_k$(c(4431943));
        _this__u8e3s4.stroke_1 = strich(5.0);
        _this__u8e3s4.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(-24.0, -14.0, 48.0, 22.0, 0.0, 180.0, 0));
        var farben = listOf_0([c(15753874), c(16765503), c(8280002), c(16740419), c(5227511)]);
        var inductionVariable = 0;
        if (inductionVariable < 5)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a = 3.141592653589793 * (0.08 + 0.21 * i);
            // Inline function 'kotlin.math.cos' call
            var bx = -24 * Math.cos(a);
            // Inline function 'kotlin.math.sin' call
            var by = -3 - 11 * Math.sin(a);
            var inductionVariable_0 = 0;
            if (inductionVariable_0 < 5)
              do {
                var k = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                // Inline function 'kotlin.math.cos' call
                var x = k * 1.257;
                var tmp = bx + 4 * Math.cos(x);
                // Inline function 'kotlin.math.sin' call
                var x_0 = k * 1.257;
                var tmp$ret$3 = Math.sin(x_0);
                kreis(_this__u8e3s4, tmp, by + 4 * tmp$ret$3, 3, farben.get_c1px32_k$(i));
              }
               while (inductionVariable_0 < 5);
            kreis(_this__u8e3s4, bx, by, 2.2, c(16774557));
          }
           while (inductionVariable < 5);
        break;
    }
  }
  function brille(_this__u8e3s4, nr, d) {
    _init_properties_Spiele2_kt__kbxse();
    switch (nr) {
      case 0:
        linie(_this__u8e3s4, -d + 6, -2, d - 6, -2, get_TINTE(), 2.4);
        linie(_this__u8e3s4, -d - 9, -3, -d - 15, -7, get_TINTE(), 2.4);
        linie(_this__u8e3s4, d + 9, -3, d + 15, -7, get_TINTE(), 2.4);
        kasten(_this__u8e3s4, -d - 10, -8, 20, 15, 6, c(2503224), get_TINTE(), 2.0);
        kasten(_this__u8e3s4, d - 10, -8, 20, 15, 6, c(2503224), get_TINTE(), 2.0);
        linie(_this__u8e3s4, -d - 5, -4, -d + 1, -4, c(16777215, 150), 2.0);
        linie(_this__u8e3s4, d - 5, -4, d + 1, -4, c(16777215, 150), 2.0);
        break;
      case 1:
        linie(_this__u8e3s4, -d + 10, 0, d - 10, 0, c(13840175), 2.6);
        kreis(_this__u8e3s4, -d, 0, 10.5, c(16777215, 90), c(13840175), 3.0);
        kreis(_this__u8e3s4, d, 0, 10.5, c(16777215, 90), c(13840175), 3.0);
        break;
      default:
        linie(_this__u8e3s4, -d + 8, 0, d - 8, 0, c(11342935), 2.6);
        form(_this__u8e3s4, stern(-d, 0.0, 13.0, 6.0), c(16765503, 210), c(11342935), 2.4);
        form(_this__u8e3s4, stern(d, 0.0, 13.0, 6.0), c(16765503, 210), c(11342935), 2.4);
        break;
    }
  }
  function halsschmuck(_this__u8e3s4, nr) {
    _init_properties_Spiele2_kt__kbxse();
    switch (nr) {
      case 0:
        form(_this__u8e3s4, pfad([-17, -9, -17, 9, 0, 0]), c(15022389), get_TINTE(), 2.0);
        form(_this__u8e3s4, pfad([17, -9, 17, 9, 0, 0]), c(15022389), get_TINTE(), 2.0);
        kreis(_this__u8e3s4, 0, 0, 4.5, c(12000284), get_TINTE(), 1.8);
        break;
      case 1:
        kasten(_this__u8e3s4, 5, 0, 11, 26, 3, c(2001125), get_TINTE(), 2.0);
        linie(_this__u8e3s4, 6, 18, 15, 18, get_WEISS(), 2.0);
        linie(_this__u8e3s4, 6, 12, 15, 12, get_WEISS(), 2.0);
        kasten(_this__u8e3s4, -21, -6, 42, 12, 6, c(2001125), get_TINTE(), 2.0);
        break;
      default:
        var inductionVariable = 0;
        if (inductionVariable < 7)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a = 3.141592653589793 * (0.12 + 0.127 * i);
            // Inline function 'kotlin.math.cos' call
            var tmp = -20 * Math.cos(a);
            // Inline function 'kotlin.math.sin' call
            var tmp$ret$1 = Math.sin(a);
            kreis(_this__u8e3s4, tmp, -4 + 13 * tmp$ret$1, 3.6, (i % 2 | 0) === 0 ? c(16301008) : get_WEISS(), get_TINTE(), 1.5);
          }
           while (inductionVariable < 7);
        break;
    }
  }
  function maleBuehne($this, g, x, y, b, h) {
    kasten(g, x, y, b, h, 30, c(16774084));
    oval(g, x + b / 2, y + h * 0.52, b * 0.36, h * 0.42, c(16776166));
  }
  function foto($this) {
    var b = new BufferedImage(get_MB(), get_MH(), 1);
    var g = b.createGraphics_gx8crr_k$();
    schoen(g);
    g.scale_sr20cm_k$(get_K(), get_K());
    g.set_color_rdzxj6_k$(c(16774084));
    g.fillRect_j7kpmf_k$(0, 0, 1116, 700);
    oval(g, 1116 / 2.0, 700 * 0.52, 1116 * 0.3, 700 * 0.42, c(16776166));
    $this.maleFigur_nw6cct_k$(g, 1116 / 2.0, 700 / 2.0 + 30, 1.25);
    g.dispose_3nnxhr_k$();
    if ($this.w_1.app_1.speichereBild_uzxuw1_k$(b, 'Foto')) {
      Klang_getInstance().ding_oqffam_k$();
      $this.w_1.app_1.sag$default_1sotp3_k$('Klick!', 'Dein Foto liegt bei Meine Bilder.');
      $this.w_1.geschafft_dcv0rr_k$(new Long(700, 0));
    } else {
      $this.w_1.app_1.sag$default_1sotp3_k$('Oh nein!', 'Das Foto konnte ich nicht speichern.');
    }
  }
  function feld($this, g, x, y, gewaehlt, bild, aktion) {
    kasten(g, x, y + 4, 92, 92, 18, c(8018990, 36));
    kasten(g, x, y, 92, 92, 18, gewaehlt ? c(15723263) : get_WEISS(), gewaehlt ? get_AKZENT() : c(15260868), gewaehlt ? 5.0 : 3.0);
    var tmp1 = x + 46;
    // Inline function 'lokal' call
    var cy = y + 46;
    var alt = g.get_transform_px941v_k$();
    g.translate_cys4vy_k$(numberToDouble(tmp1), numberToDouble(cy));
    if (!(0.0 === 0.0)) {
      g.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(1.0 === 1.0)) {
      g.scale_sr20cm_k$(1.0, 1.0);
    }
    // Inline function 'Verkleiden.feld.<anonymous>' call
    bild();
    g.set_transform_jqh5mt_k$(alt);
    if (!$this.w_1.get_belegt_bdle5u_k$()) {
      $this.w_1.app_1.knopf_azykd7_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(x, y, 92.0, 92.0, 36.0, 36.0), aktion);
    }
  }
  function rundKnopf_0($this, g, cx, cy, nachLinks, aktion) {
    kreis(g, cx, cy + 4, 38, c(8018990, 40));
    kreis(g, cx, cy, 38, c(16765503), get_TINTE(), 3.0);
    var s = nachLinks ? -1 : 1;
    form(g, pfad([cx - imul(10, s), cy - 16, cx - imul(10, s), cy + 16, cx + imul(16, s), cy]), get_TINTE(), get_TINTE(), 2.0);
    if (!$this.w_1.get_belegt_bdle5u_k$()) {
      $this.w_1.app_1.knopf_azykd7_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(cx - 44, cy - 44, 88.0, 88.0), aktion);
    }
  }
  function grossKnopf($this, g, x, y, b, name, grund, aktion) {
    kasten(g, x, y + 5, b, 80, 40, c(1774656, 40));
    kasten(g, x, y, b, 80, 40, grund, get_TINTE(), 3.0);
    text(g, name, x + b / 2, y + 49, 24, get_TINTE(), true, 1, numberToInt(b - 30));
    if (!$this.w_1.get_belegt_bdle5u_k$()) {
      $this.w_1.app_1.knopf_azykd7_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(x, y, b, 80.0, 80.0, 80.0), aktion);
    }
  }
  function wechsle($this, schritt) {
    $this.modell_1 = (($this.modell_1 + schritt | 0) + get_MODELLE().get_size_woubt6_k$() | 0) % get_MODELLE().get_size_woubt6_k$() | 0;
    $this.w_1.app_1.sag$default_1sotp3_k$(get_MODELLE().get_c1px32_k$($this.modell_1).name_1, 'Wen ziehen wir heute an?');
  }
  function Verkleiden$male$lambda(this$0) {
    return () => {
      wechsle(this$0, -1);
      return Unit_instance;
    };
  }
  function Verkleiden$male$lambda_0(this$0) {
    return () => {
      wechsle(this$0, 1);
      return Unit_instance;
    };
  }
  function Verkleiden$male$lambda_1($g, $i) {
    return () => {
      var this_0 = $g;
      var alt = this_0.get_transform_px941v_k$();
      this_0.translate_cys4vy_k$(numberToDouble(0), numberToDouble(22));
      if (!(0.0 === 0.0)) {
        this_0.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(1.25 === 1.0)) {
        this_0.scale_sr20cm_k$(1.25, 1.25);
      }
      // Inline function 'Verkleiden.male.<anonymous>.<anonymous>' call
      hut($g, $i);
      this_0.set_transform_jqh5mt_k$(alt);
      return Unit_instance;
    };
  }
  function Verkleiden$male$lambda_2(this$0, $i) {
    return () => {
      this$0.hutNr_1 = this$0.hutNr_1 === $i ? -1 : $i;
      this$0.w_1.app_1.sag$default_1sotp3_k$(get_HUETE().get_c1px32_k$($i), this$0.hutNr_1 === $i ? 'Steht dir gut!' : 'Wieder abgesetzt.');
      return Unit_instance;
    };
  }
  function Verkleiden$male$lambda_3($g, $i) {
    return () => {
      var this_0 = $g;
      var alt = this_0.get_transform_px941v_k$();
      this_0.translate_cys4vy_k$(numberToDouble(0), numberToDouble(2));
      if (!(0.0 === 0.0)) {
        this_0.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(1.35 === 1.0)) {
        this_0.scale_sr20cm_k$(1.35, 1.35);
      }
      // Inline function 'Verkleiden.male.<anonymous>.<anonymous>' call
      brille($g, $i, 13.0);
      this_0.set_transform_jqh5mt_k$(alt);
      return Unit_instance;
    };
  }
  function Verkleiden$male$lambda_4(this$0, $i) {
    return () => {
      this$0.brilleNr_1 = this$0.brilleNr_1 === $i ? -1 : $i;
      this$0.w_1.app_1.sag$default_1sotp3_k$(get_BRILLEN().get_c1px32_k$($i), this$0.brilleNr_1 === $i ? 'Sehr schick!' : 'Wieder abgesetzt.');
      return Unit_instance;
    };
  }
  function Verkleiden$male$lambda_5($g, $i) {
    return () => {
      var tmp0 = $g;
      var cy = $i === 1 ? -6 : 0;
      var alt = tmp0.get_transform_px941v_k$();
      tmp0.translate_cys4vy_k$(numberToDouble(0), numberToDouble(cy));
      if (!(0.0 === 0.0)) {
        tmp0.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(1.5 === 1.0)) {
        tmp0.scale_sr20cm_k$(1.5, 1.5);
      }
      // Inline function 'Verkleiden.male.<anonymous>.<anonymous>' call
      halsschmuck($g, $i);
      tmp0.set_transform_jqh5mt_k$(alt);
      return Unit_instance;
    };
  }
  function Verkleiden$male$lambda_6(this$0, $i) {
    return () => {
      this$0.halsNr_1 = this$0.halsNr_1 === $i ? -1 : $i;
      this$0.w_1.app_1.sag$default_1sotp3_k$(get_HALSSCHMUCK().get_c1px32_k$($i), this$0.halsNr_1 === $i ? 'Wie h\xFCbsch!' : 'Wieder abgelegt.');
      return Unit_instance;
    };
  }
  function Verkleiden$male$lambda_7(this$0) {
    return () => {
      this$0.hutNr_1 = this$0.w_1.zufall_1.nextInt_kn2qxo_k$(get_HUETE().get_size_woubt6_k$());
      this$0.brilleNr_1 = this$0.w_1.zufall_1.nextInt_kn2qxo_k$(get_BRILLEN().get_size_woubt6_k$());
      this$0.halsNr_1 = this$0.w_1.zufall_1.nextInt_kn2qxo_k$(get_HALSSCHMUCK().get_size_woubt6_k$());
      Klang_getInstance().glitzer_dmx3i1_k$();
      this$0.w_1.app_1.sag$default_1sotp3_k$('Simsalabim!', get_HUETE().get_c1px32_k$(this$0.hutNr_1) + ', ' + get_BRILLEN().get_c1px32_k$(this$0.brilleNr_1) + ' und ' + get_HALSSCHMUCK().get_c1px32_k$(this$0.halsNr_1) + '.');
      return Unit_instance;
    };
  }
  function Verkleiden$male$lambda_8(this$0) {
    return () => {
      foto(this$0);
      return Unit_instance;
    };
  }
  function MODELLE$lambda(it) {
    _init_properties_Spiele2_kt__kbxse();
    kleks(it, 0, 0, false);
    return Unit_instance;
  }
  function MODELLE$lambda_0(it) {
    _init_properties_Spiele2_kt__kbxse();
    tier(it, 0, 0, 0, 1.0);
    return Unit_instance;
  }
  function MODELLE$lambda_1(it) {
    _init_properties_Spiele2_kt__kbxse();
    tier(it, 1, 0, 0, 1.0);
    return Unit_instance;
  }
  function MODELLE$lambda_2(it) {
    _init_properties_Spiele2_kt__kbxse();
    tier(it, 5, 0, 0, 1.0);
    return Unit_instance;
  }
  var properties_initialized_Spiele2_kt_sbney8;
  function _init_properties_Spiele2_kt__kbxse() {
    if (!properties_initialized_Spiele2_kt_sbney8) {
      properties_initialized_Spiele2_kt_sbney8 = true;
      schattenBilder = HashMap.new_kotlin_collections_HashMap_2a5kxx_k$();
      var tmp = c(16761095);
      // Inline function 'kotlin.collections.map' call
      var this_0 = until(0, 10);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
      var inductionVariable = this_0.first_1;
      var last = this_0.last_1;
      if (inductionVariable <= last)
        do {
          var item = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'PUNKTE_LEICHT.<anonymous>' call
          var it = item;
          var r = (it % 2 | 0) === 0 ? 46.0 : 20.0;
          var a = bogenmass(-90.0 + imul(36, it));
          // Inline function 'kotlin.math.cos' call
          var tmp_0 = 50 + r * Math.cos(a);
          // Inline function 'kotlin.math.sin' call
          var tmp$ret$1 = Math.sin(a);
          var tmp$ret$2 = new Pair(tmp_0, 54 + r * tmp$ret$1);
          destination.add_utx5q5_k$(tmp$ret$2);
        }
         while (!(item === last));
      PUNKTE_LEICHT = listOf_0([new PunkteBild('ein Stern', tmp, destination), pb('ein Haus', 16747109, new Int32Array([18, 92, 18, 50, 50, 16, 82, 50, 82, 92])), pb('ein Fisch', 5227511, new Int32Array([6, 50, 30, 26, 58, 30, 76, 43, 94, 26, 94, 74, 76, 57, 58, 70, 30, 74])), pb('ein Segelboot', 6600182, new Int32Array([10, 68, 44, 68, 44, 10, 82, 56, 56, 56, 56, 68, 90, 68, 76, 90, 24, 90])), pb('ein Diamant', 8445674, new Int32Array([18, 36, 34, 14, 66, 14, 82, 36, 50, 90])), pb('eine Krone', 16761095, new Int32Array([14, 86, 8, 32, 30, 54, 50, 22, 70, 54, 92, 32, 86, 86])), pb('eine Katze', 16758605, new Int32Array([18, 10, 36, 28, 64, 28, 82, 10, 86, 50, 72, 78, 50, 90, 28, 78, 14, 50]))]);
      PUNKTE_SCHWER = listOf_0([pb('ein Herz', 15684432, new Int32Array([50, 30, 62, 16, 80, 16, 92, 32, 88, 52, 70, 72, 50, 90, 30, 72, 12, 52, 8, 32, 20, 16, 38, 16])), pb('eine Rakete', 11583173, new Int32Array([50, 5, 66, 26, 66, 58, 84, 82, 66, 74, 57, 74, 50, 92, 43, 74, 34, 74, 16, 82, 34, 58, 34, 26])), pb('ein Tannenbaum', 4431943, new Int32Array([50, 6, 68, 30, 58, 30, 76, 54, 64, 54, 84, 80, 56, 80, 56, 94, 44, 94, 44, 80, 16, 80, 36, 54, 24, 54, 42, 30, 32, 30])), pb('ein Auto', 15022389, new Int32Array([6, 74, 6, 56, 24, 52, 34, 32, 66, 32, 78, 52, 94, 56, 94, 74, 84, 74, 76, 86, 66, 74, 36, 74, 26, 86, 16, 74])), pb('ein Haus mit Schornstein', 16747109, new Int32Array([14, 94, 14, 50, 4, 50, 50, 10, 62, 20, 62, 10, 74, 10, 74, 31, 96, 50, 86, 50, 86, 94]))]);
      var tmp_1 = to(0.0, -42.0);
      var tmp_2 = to(0.0, -8.0);
      var tmp_3 = to(0.0, 30.0);
      var tmp_4 = new Modell('Kleks', 4.4, tmp_1, tmp_2, 13.0, tmp_3, 1.0, MODELLE$lambda);
      var tmp_5 = to(0.0, -27.0);
      var tmp_6 = to(0.0, -14.0);
      var tmp_7 = to(0.0, 3.5);
      var tmp_8 = new Modell('Katze', 5.0, tmp_5, tmp_6, 7.0, tmp_7, 0.55, MODELLE$lambda_0);
      var tmp_9 = to(0.0, -28.0);
      var tmp_10 = to(0.0, -18.0);
      var tmp_11 = to(0.0, 4.0);
      var tmp_12 = new Modell('Hund', 5.0, tmp_9, tmp_10, 7.0, tmp_11, 0.55, MODELLE$lambda_1);
      var tmp_13 = to(0.0, -18.0);
      var tmp_14 = to(0.0, -9.0);
      var tmp_15 = to(0.0, 6.5);
      MODELLE = listOf_0([tmp_4, tmp_8, tmp_12, new Modell('Hase', 5.0, tmp_13, tmp_14, 6.0, tmp_15, 0.5, MODELLE$lambda_2)]);
      HUETE = listOf_0(['Krone', 'Zylinder', 'Partyhut', 'Piratenhut', 'Bommelm\xFCtze', 'Blumenkranz']);
      BRILLEN = listOf_0(['Sonnenbrille', 'Runde Brille', 'Sternbrille']);
      HALSSCHMUCK = listOf_0(['Fliege', 'Schal', 'Perlenkette']);
    }
  }
  function get_ZAHLEN_LEICHT() {
    _init_properties_Spiele3_kt__kvqdr();
    return ZAHLEN_LEICHT;
  }
  var ZAHLEN_LEICHT;
  function get_ZAHLEN_SCHWER() {
    _init_properties_Spiele3_kt__kvqdr();
    return ZAHLEN_SCHWER;
  }
  var ZAHLEN_SCHWER;
  function maleBild($this, g, x, dinge) {
    var b = 1116 * $this.mass_1;
    var h = 700 * $this.mass_1;
    kasten(g, x + 3, $this.obenY_1 + 6, b, h, 20, c(8018990, 50));
    var alt = g.get_clip_wok5uh_k$();
    g.clip_dwodkh_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(x, $this.obenY_1, b, h, 40.0, 40.0));
    var tmp2 = $this.obenY_1;
    // Inline function 'lokal' call
    var massstab = $this.mass_1;
    var alt_0 = g.get_transform_px941v_k$();
    g.translate_cys4vy_k$(numberToDouble(x), numberToDouble(tmp2));
    if (!(0.0 === 0.0)) {
      g.rotate_9kbnph_k$(bogenmass(0.0));
    }
    if (!(massstab === 1.0)) {
      g.scale_sr20cm_k$(massstab, massstab);
    }
    // Inline function 'Unterschiede.maleBild.<anonymous>' call
    welt(g, $this.welt_1);
    var iterator = dinge.iterator_jk1svi_k$();
    var index = 0;
    $l$loop: while (iterator.hasNext_bitz1p_k$()) {
      var i = index;
      index = index + 1 | 0;
      var d = iterator.next_20eer_k$();
      if (d == null)
        continue $l$loop;
      var p = $this.plaetze_1.get_c1px32_k$(i);
      var tmp1 = p.x_1;
      var tmp2_0 = p.y_1;
      // Inline function 'lokal' call
      var massstab_0 = p.mass_1;
      var alt_1 = g.get_transform_px941v_k$();
      g.translate_cys4vy_k$(numberToDouble(tmp1), numberToDouble(tmp2_0));
      if (!(0.0 === 0.0)) {
        g.rotate_9kbnph_k$(bogenmass(0.0));
      }
      if (!(massstab_0 === 1.0)) {
        g.scale_sr20cm_k$(massstab_0, massstab_0);
      }
      // Inline function 'Unterschiede.maleBild.<anonymous>.<anonymous>' call
      figurUnten(g, d.art_1, d.nr_1, d.farbe_1);
      figurOben(g, d.art_1, d.nr_1, false);
      g.set_transform_jqh5mt_k$(alt_1);
    }
    g.set_transform_jqh5mt_k$(alt_0);
    g.set_clip_sfio55_k$(alt);
    kasten(g, x, $this.obenY_1, b, h, 20, null, get_TINTE(), 3.5);
    var _iterator__ex2g4s = $this.gefunden_1.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var i_0 = _iterator__ex2g4s.next_20eer_k$();
      var p_0 = $this.plaetze_1.get_c1px32_k$(i_0);
      kreis(g, x + p_0.x_1 * $this.mass_1, $this.obenY_1 + p_0.y_1 * $this.mass_1, (36 * p_0.mass_1 + 14) * $this.mass_1, null, get_WEISS(), 9.0);
      kreis(g, x + p_0.x_1 * $this.mass_1, $this.obenY_1 + p_0.y_1 * $this.mass_1, (36 * p_0.mass_1 + 14) * $this.mass_1, null, c(3055183), 5.0);
    }
  }
  function schlage($this, i) {
    Klang_getInstance().note_64knwc_k$($this.hz_1.get_c1px32_k$(i));
    $this.leuchtet_1[i] = $this.w_1.zeit_1;
  }
  function Xylophon$male$lambda(this$0) {
    return () => {
      var tmp;
      if (!(this$0.phase_1 === 1)) {
        this$0.vorspielen_lgwj9p_k$();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function Vorlage$_init_$lambda_x5mmld(it) {
    return Unit_instance;
  }
  function re(x, y, b, h) {
    _init_properties_Spiele3_kt__kvqdr();
    return Double_1.new_fx_awt_geom_Rectangle2D_Double_e0vnn_k$(numberToDouble(x), numberToDouble(y), numberToDouble(b), numberToDouble(h));
  }
  function el(x, y, b, h) {
    _init_properties_Spiele3_kt__kvqdr();
    return Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(numberToDouble(x), numberToDouble(y), numberToDouble(b), numberToDouble(h));
  }
  function hell($this, f) {
    return (((imul(f.red_1, 299) + imul(f.green_1, 587) | 0) + imul(f.blue_1, 114) | 0) / 1000 | 0) > 150;
  }
  function _get_links__eq4bew($this) {
    return 16.0 + (1568.0 - $this.breit_1 * $this.get_zelle_j2b4j5_k$()) / 2;
  }
  function _get_oben__dbcemn($this) {
    return 100.0 + 50 + (600 - $this.hoch_1 * $this.get_zelle_j2b4j5_k$()) / 2;
  }
  function gehe($this, x, y) {
    if ($this.angekommen_1)
      return Unit_instance;
    var zx = numberToInt((x - _get_links__eq4bew($this)) / $this.get_zelle_j2b4j5_k$());
    var zy = numberToInt((y - _get_oben__dbcemn($this)) / $this.get_zelle_j2b4j5_k$());
    if (x < _get_links__eq4bew($this) || y < _get_oben__dbcemn($this) || zx >= $this.breit_1 || zy >= $this.hoch_1)
      return Unit_instance;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 40)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'Labyrinth.gehe.<anonymous>' call
        if ($this.hx_1 === zx && $this.hy_1 === zy)
          return Unit_instance;
        var dx = vorzeichen(zx - $this.hx_1 | 0);
        var dy = vorzeichen(zy - $this.hy_1 | 0);
        var zuerstQuer = abs(zx - $this.hx_1 | 0) >= abs(zy - $this.hy_1 | 0);
        var tmp0 = listOf_0([zuerstQuer ? to(dx, 0) : to(0, dy), zuerstQuer ? to(0, dy) : to(dx, 0)]);
        var tmp$ret$1;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            // Inline function 'Labyrinth.gehe.<anonymous>.<anonymous>' call
            var sx = element.component1_7eebsc_k$();
            var sy = element.component2_7eebsb_k$();
            if ((!(sx === 0) || !(sy === 0)) && $this.offen_tou4rs_k$($this.hx_1, $this.hy_1, sx, sy)) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
          tmp$ret$1 = null;
        }
        var tmp0_elvis_lhs = tmp$ret$1;
        var tmp;
        if (tmp0_elvis_lhs == null) {
          return Unit_instance;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var schritt = tmp;
        $this.hx_1 = $this.hx_1 + schritt.first_1 | 0;
        $this.hy_1 = $this.hy_1 + schritt.second_1 | 0;
        var neu = new Pair($this.hx_1, $this.hy_1);
        if ($this.weg_1.get_size_woubt6_k$() >= 2 && $this.weg_1.get_c1px32_k$($this.weg_1.get_size_woubt6_k$() - 2 | 0).equals(neu))
          $this.weg_1.removeAt_6niowx_k$($this.weg_1.get_size_woubt6_k$() - 1 | 0);
        else
          $this.weg_1.add_utx5q5_k$(neu);
        if ($this.hx_1 === ($this.breit_1 - 1 | 0) && $this.hy_1 === ($this.hoch_1 - 1 | 0)) {
          $this.angekommen_1 = true;
          Klang_getInstance().tier_morhwm_k$(5);
          $this.w_1.app_1.sag_7pp3ev_k$('Mmh, lecker!', 'Der Hase hat die Karotte gefunden.', get_AKZENT(), new Long(650, 0));
          $this.w_1.geschafft_dcv0rr_k$(new Long(1600, 0));
          return Unit_instance;
        }
      }
       while (inductionVariable < 40);
  }
  function maleKarotte($this, g) {
    linie(g, 0, -16, -9, -30, c(4431943), 5.0);
    linie(g, 0, -16, 0, -33, c(4431943), 5.0);
    linie(g, 0, -16, 9, -30, c(4431943), 5.0);
    var k = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
    k.moveTo_ltzpwk_k$(-13.0, -14.0);
    k.quadTo_w4y8r6_k$(0.0, -22.0, 13.0, -14.0);
    k.lineTo_a1jkg1_k$(2.0, 26.0);
    k.quadTo_w4y8r6_k$(0.0, 30.0, -2.0, 26.0);
    k.closePath_hm2tg3_k$();
    form(g, k, c(16485376), get_TINTE(), 2.4);
    linie(g, -5, -4, 3, -2, c(12935680), 2.0);
    linie(g, -2, 8, 4, 10, c(12935680), 2.0);
  }
  function neueRunde_0($this) {
    var z = $this.w_1.zufall_1;
    var tmp = $this;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = numberRangeToNumber(0, 7);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    var inductionVariable = tmp0.first_1;
    var last = tmp0.last_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'Zaehlen.neueRunde.<anonymous>' call
        if (!(element === $this.art_1)) {
          destination.add_utx5q5_k$(element);
        }
      }
       while (!(element === last));
    // Inline function 'kotlin.let' call
    // Inline function 'Zaehlen.neueRunde.<anonymous>' call
    tmp.art_1 = destination.get_c1px32_k$(z.nextInt_kn2qxo_k$(destination.get_size_woubt6_k$()));
    $this.anzahl_1 = $this.stufe_1 === 0 ? 1 + z.nextInt_kn2qxo_k$(5) | 0 : 3 + z.nextInt_kn2qxo_k$(7) | 0;
    var andere = $this.stufe_1 === 0 ? 0 : 2 + z.nextInt_kn2qxo_k$(3) | 0;
    // Inline function 'kotlin.collections.filter' call
    var tmp0_0 = numberRangeToNumber(0, 7);
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    var inductionVariable_0 = tmp0_0.first_1;
    var last_0 = tmp0_0.last_1;
    if (inductionVariable_0 <= last_0)
      do {
        var element_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        // Inline function 'Zaehlen.neueRunde.<anonymous>' call
        if (!(element_0 === $this.art_1)) {
          destination_0.add_utx5q5_k$(element_0);
        }
      }
       while (!(element_0 === last_0));
    var fremde = take(shuffled_0(destination_0, z), 2);
    var orte = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    var versuche = 0;
    $l$loop: while (true) {
      var tmp_0;
      if (orte.get_size_woubt6_k$() < ($this.anzahl_1 + andere | 0)) {
        var _unary__edvuaz = versuche;
        versuche = _unary__edvuaz + 1 | 0;
        tmp_0 = _unary__edvuaz < 4000;
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        break $l$loop;
      }
      var x = 16.0 + 110 + z.nextDouble_s2xvfg_k$() * (1568.0 - 220);
      var y = 100.0 + 300 + z.nextDouble_s2xvfg_k$() * 185;
      var tmp$ret$8;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_1;
        if (isInterface(orte, Collection)) {
          tmp_1 = orte.isEmpty_y1axqb_k$();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$8 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = orte.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element_1 = _iterator__ex2g4s.next_20eer_k$();
          // Inline function 'Zaehlen.neueRunde.<anonymous>' call
          var tmp0_1 = element_1.first_1 - x;
          // Inline function 'kotlin.math.hypot' call
          var y_0 = element_1.second_1 - y;
          if (hypot(tmp0_1, y_0) < 132) {
            tmp$ret$8 = false;
            break $l$block_0;
          }
        }
        tmp$ret$8 = true;
      }
      if (tmp$ret$8) {
        orte.add_utx5q5_k$(new Pair(x, y));
      }
    }
    var tmp_2 = $this;
    var tmp8 = $this.anzahl_1;
    // Inline function 'kotlin.math.min' call
    var b = orte.get_size_woubt6_k$();
    tmp_2.anzahl_1 = Math.min(tmp8, b);
    var tmp_3 = $this;
    // Inline function 'kotlin.collections.mapIndexed' call
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_1 = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(orte, 10));
    var index = 0;
    var _iterator__ex2g4s_0 = orte.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var item = _iterator__ex2g4s_0.next_20eer_k$();
      var _unary__edvuaz_0 = index;
      index = _unary__edvuaz_0 + 1 | 0;
      // Inline function 'Zaehlen.neueRunde.<anonymous>' call
      var i = checkIndexOverflow(_unary__edvuaz_0);
      var tmp$ret$12 = new Tier_0(i < $this.anzahl_1 ? $this.art_1 : fremde.get_c1px32_k$(i % 2 | 0), item.first_1, item.second_1);
      destination_1.add_utx5q5_k$(tmp$ret$12);
    }
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_4 = Zaehlen$neueRunde$lambda;
    var tmp$ret$15 = new sam$kotlin_Comparator$0_1(tmp_4);
    tmp_3.tiere_1 = sortedWith(destination_1, tmp$ret$15);
    var wahl = hashSetOf([$this.anzahl_1]);
    // Inline function 'kotlin.collections.filter' call
    var tmp0_2 = listOf_0([$this.anzahl_1 - 2 | 0, $this.anzahl_1 - 1 | 0, $this.anzahl_1 + 1 | 0, $this.anzahl_1 + 2 | 0]);
    // Inline function 'kotlin.collections.filterTo' call
    var destination_2 = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
    var _iterator__ex2g4s_1 = tmp0_2.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
      var element_2 = _iterator__ex2g4s_1.next_20eer_k$();
      // Inline function 'Zaehlen.neueRunde.<anonymous>' call
      if (element_2 >= 1) {
        destination_2.add_utx5q5_k$(element_2);
      }
    }
    var nachbarn = shuffled_0(destination_2, z);
    var _iterator__ex2g4s_2 = nachbarn.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_2.hasNext_bitz1p_k$()) {
      var n = _iterator__ex2g4s_2.next_20eer_k$();
      if (wahl.get_size_woubt6_k$() < ($this.stufe_1 === 0 ? 3 : 4)) {
        wahl.add_utx5q5_k$(n);
      }
    }
    $this.antworten_1 = sorted(wahl);
    $this.gezaehlt_1 = 0;
    $this.weiterUm_1 = new Long(-1, -1);
    $this.falschSeit_1.clear_j9egeb_k$();
    $this.hilfe_qhdlc6_k$();
  }
  function Zaehlen$neueRunde$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    // Inline function 'Zaehlen.neueRunde.<anonymous>' call
    var tmp = a.y_1;
    // Inline function 'Zaehlen.neueRunde.<anonymous>' call
    var tmp$ret$1 = b.y_1;
    return compareValues(tmp, tmp$ret$1);
  }
  function ZAHLEN_LEICHT$lambda() {
    _init_properties_Spiele3_kt__kvqdr();
    return listOf_0([new Feld(re(0, 0, 800, 330), 1, 120.0, 240.0), new Feld(re(0, 330, 800, 170), 3, 120.0, 440.0), new Feld(el(620, 36, 124, 124), 2, 682.0, 98.0), new Feld(el(560, 300, 190, 124), 3, 655.0, 364.0), new Feld(re(270, 220, 260, 200), 2, 400.0, 262.0), new Feld(pfad([240, 220, 400, 90, 560, 220]), 4, 400.0, 176.0), new Feld(re(370, 300, 60, 120), 4, 400.0, 366.0), new Feld(re(296, 246, 56, 56), 1, 324.0, 276.0), new Feld(re(448, 246, 56, 56), 1, 476.0, 276.0)]);
  }
  function ZAHLEN_LEICHT$lambda_0() {
    _init_properties_Spiele3_kt__kvqdr();
    return listOf_0([new Feld(re(0, 0, 800, 500), 1, 110.0, 90.0), new Feld(el(-120, 410, 1040, 220), 3, 400.0, 466.0), new Feld(el(70, 230, 60, 230), 4, 100.0, 340.0), new Feld(el(680, 260, 60, 200), 4, 710.0, 350.0), new Feld(pfad([330, 172, 420, 80, 480, 176]), 3, 412.0, 138.0), new Feld(pfad([520, 250, 660, 150, 660, 350]), 3, 612.0, 250.0), new Feld(el(230, 150, 320, 200), 2, 420.0, 262.0)]);
  }
  function ZAHLEN_LEICHT$lambda_1(g) {
    _init_properties_Spiele3_kt__kvqdr();
    kreis(g, 292, 216, 24, get_WEISS(), get_TINTE(), 3.0);
    kreis(g, 286, 218, 9, get_TINTE());
    g.set_color_rdzxj6_k$(get_TINTE());
    g.stroke_1 = strich(3.0);
    g.draw_3xuw63_k$(Double_5.new_fx_awt_geom_Arc2D_Double_r0uap4_k$(236.0, 250.0, 40.0, 30.0, 200.0, 120.0, 0));
    var _iterator__ex2g4s = listOf_0([new Triple(150, 160, 16), new Triple(184, 104, 11), new Triple(630, 96, 14)]).iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.next_20eer_k$();
      var x = _destruct__k2r9zo.component1_7eebsc_k$();
      var y = _destruct__k2r9zo.component2_7eebsb_k$();
      var r = _destruct__k2r9zo.component3_7eebsa_k$();
      kreis(g, x, y, r, null, get_WEISS(), 4.0);
    }
    return Unit_instance;
  }
  function ZAHLEN_SCHWER$lambda() {
    _init_properties_Spiele3_kt__kvqdr();
    return listOf_0([new Feld(re(0, 0, 800, 500), 1, 90.0, 430.0), new Feld(el(556, 50, 190, 190), 6, 652.0, 146.0), new Feld(stern(140.0, 112.0, 50.0, 22.0), 4, 140.0, 114.0), new Feld(stern(640.0, 392.0, 48.0, 21.0), 4, 640.0, 394.0), new Feld(stern(160.0, 300.0, 44.0, 19.0), 4, 160.0, 302.0), new Feld(pfad([304, 270, 200, 416, 304, 380]), 3, 270.0, 366.0), new Feld(pfad([436, 270, 540, 416, 436, 380]), 3, 470.0, 366.0), new Feld(pfad([326, 366, 370, 474, 414, 366]), 4, 370.0, 400.0), new Feld(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(300.0, 130.0, 140.0, 240.0, 30.0, 30.0), 2, 370.0, 300.0), new Feld(pfad([300, 142, 370, 28, 440, 142]), 3, 370.0, 106.0), new Feld(el(334, 168, 72, 72), 5, 370.0, 204.0)]);
  }
  function ZAHLEN_SCHWER$lambda_0() {
    _init_properties_Spiele3_kt__kvqdr();
    // Inline function 'kotlin.collections.map' call
    var this_0 = until(0, 5);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList.new_kotlin_collections_ArrayList_tdd6ob_k$(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.first_1;
    var last = this_0.last_1;
    if (inductionVariable <= last)
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'ZAHLEN_SCHWER.<anonymous>.<anonymous>' call
        var a = 2 * 3.141592653589793 * item / 5 - 3.141592653589793 / 2;
        // Inline function 'kotlin.math.cos' call
        var tmp = 698 + 44 * Math.cos(a) - 34;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$1 = Math.sin(a);
        var tmp_0 = el(tmp, 248 + 44 * tmp$ret$1 - 34, 68, 68);
        // Inline function 'kotlin.math.cos' call
        var tmp_1 = 698 + 50 * Math.cos(a);
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        var tmp$ret$4 = new Feld(tmp_0, 6, tmp_1, 248 + 50 * tmp$ret$3);
        destination.add_utx5q5_k$(tmp$ret$4);
      }
       while (!(item === last));
    var blume = destination;
    return plus(plus_0(listOf_0([new Feld(re(0, 0, 800, 400), 1, 90.0, 80.0), new Feld(re(0, 400, 800, 100), 5, 90.0, 456.0), new Feld(el(215, 80, 180, 180), 2, 305.0, 116.0), new Feld(el(405, 80, 180, 180), 2, 495.0, 116.0), new Feld(el(245, 240, 140, 140), 3, 312.0, 312.0), new Feld(el(415, 240, 140, 140), 3, 488.0, 312.0), new Feld(el(276, 140, 70, 70), 4, 311.0, 175.0), new Feld(el(454, 140, 70, 70), 4, 489.0, 175.0)]), blume), new Feld(el(672, 222, 52, 52), 4, 698.0, 248.0));
  }
  function ZAHLEN_SCHWER$lambda_1(g) {
    _init_properties_Spiele3_kt__kvqdr();
    linie(g, 698, 318, 698, 430, c(3046706), 9.0);
    linie(g, 392, 112, 366, 60, get_TINTE(), 4.0);
    linie(g, 408, 112, 434, 60, get_TINTE(), 4.0);
    oval(g, 400, 236, 16, 136, get_TINTE());
    return Unit_instance;
  }
  var properties_initialized_Spiele3_kt_sbmryp;
  function _init_properties_Spiele3_kt__kvqdr() {
    if (!properties_initialized_Spiele3_kt_sbmryp) {
      properties_initialized_Spiele3_kt_sbmryp = true;
      var tmp = listOf_0([to('Hellblau', c(8508666)), to('Gelb', c(16635957)), to('Gr\xFCn', c(6732650)), to('Rot', c(15022389))]);
      var tmp_0 = new Vorlage('ein Haus', tmp, ZAHLEN_LEICHT$lambda);
      var tmp_1 = listOf_0([to('Blau', c(6600182)), to('Orange', c(16485376)), to('Gelb', c(16635957)), to('Gr\xFCn', c(4431943))]);
      var tmp_2 = ZAHLEN_LEICHT$lambda_0;
      ZAHLEN_LEICHT = listOf_0([tmp_0, new Vorlage('ein Fisch', tmp_1, tmp_2, ZAHLEN_LEICHT$lambda_1)]);
      var tmp_3 = listOf_0([to('Dunkelblau', c(2635155)), to('Grau', c(11583173)), to('Rot', c(15022389)), to('Gelb', c(16635957)), to('Hellblau', c(8508666)), to('Orange', c(16485376))]);
      var tmp_4 = new Vorlage('eine Rakete', tmp_3, ZAHLEN_SCHWER$lambda);
      var tmp_5 = listOf_0([to('Hellblau', c(8508666)), to('Lila', c(9323693)), to('Rosa', c(16027569)), to('Gelb', c(16635957)), to('Gr\xFCn', c(6732650)), to('Rot', c(15022389))]);
      var tmp_6 = ZAHLEN_SCHWER$lambda_0;
      ZAHLEN_SCHWER = listOf_0([tmp_4, new Vorlage('ein Schmetterling', tmp_5, tmp_6, ZAHLEN_SCHWER$lambda_1)]);
    }
  }
  function testHaken(app, flaeche) {
    var t = {};
    t.punkt = testHaken$lambda(app);
    t.leiste = testHaken$lambda_0(app);
    t.blatt = testHaken$lambda_1(app);
    t.imFenster = testHaken$lambda_2(app);
    t.zeichne = testHaken$lambda_3(flaeche);
    t.ruhig = testHaken$lambda_4(app);
    t.spielSchritt = testHaken$lambda_5(app, flaeche);
    t.zustand = testHaken$lambda_6(app);
    t.farbe = testHaken$lambda_7(app);
    t.spiel = testHaken$lambda_8(app);
    t.oeffne = testHaken$lambda_9(app, flaeche);
    t.menue = testHaken$lambda_10(app);
    window.farbenTest = t;
  }
  function testHaken$lambda($app) {
    return (x, y) => {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return [$app.fensterX_qrndf9_k$(x), $app.fensterY_ed48h6_k$(y)];
    };
  }
  function testHaken$lambda_0($app) {
    return (name) => {
      var tmp0_safe_receiver = $app.leistenOrte_1.get_wei43m_k$(name);
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'testHaken.<anonymous>.<anonymous>' call
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = [$app.fensterX_qrndf9_k$(tmp0_safe_receiver.first_1), $app.fensterY_ed48h6_k$(tmp0_safe_receiver.second_1)];
      }
      return tmp;
    };
  }
  function testHaken$lambda_1($app) {
    return (bx, by) => {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return [$app.fensterX_qrndf9_k$($app.blattX_6cd891_k$(bx)), $app.fensterY_ed48h6_k$($app.blattY_njz7to_k$(by))];
    };
  }
  function testHaken$lambda_2($app) {
    return (x, y) => {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return [$app.fensterX_qrndf9_k$(800 + (x - 800) * $app.get_fensterMass_47lpmg_k$()), $app.fensterY_ed48h6_k$(480 + (y - 480) * $app.get_fensterMass_47lpmg_k$())];
    };
  }
  function testHaken$lambda_3($flaeche) {
    return () => {
      $flaeche.zeichneJetzt_qdz7o7_k$();
      return Unit_instance;
    };
  }
  function testHaken$lambda_4($app) {
    return () => {
      $app.bewegungAn_1 = false;
      $app.sprechen_1 = false;
      Klang_getInstance().an_1 = false;
      $app.wiese_1.zufall_1 = Random_1(42);
      return Unit_instance;
    };
  }
  function testHaken$lambda_5($app, $flaeche) {
    return (ms) => {
      var rest = ms;
      while (rest > 0) {
        $app.wiese_1.tick_mp7jeh_k$(new Long(33, 0));
        rest = rest - 33 | 0;
      }
      $flaeche.zeichneJetzt_qdz7o7_k$();
      return Unit_instance;
    };
  }
  function testHaken$lambda_6($app) {
    return () => {
      var z = {};
      z.modus = $app.modus_1;
      z.overlay = $app.overlay_1;
      z.werkzeug = $app.werkzeug_1;
      z.farbe = $app.farbIndex_1;
      z.figuren = $app.bild_1.figuren_1.get_size_woubt6_k$();
      z.welt = $app.bild_1.welt_1;
      z.sterne = $app.wiese_1.sterne_1;
      var tmp0_safe_receiver = $app.wiese_1.aktiv_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_name_woqyms_k$();
      z.spiel = tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs;
      z.feier = $app.wiese_1.feierSeit_1.compareTo_222nlo_k$(new Long(0, 0)) >= 0;
      z.bilder = Speicher_getInstance().bilder_myzlsk_k$().get_size_woubt6_k$();
      z.stempel = $app.stempelArt_1;
      z.geaendert = $app.bild_1.geaendert_1;
      z.faktor = get_K();
      z.breit = $app.breit_1;
      z.version = Plattform_getInstance().version_1;
      z.ort = Speicher_getInstance().get_ort_18iyyg_k$();
      return z;
    };
  }
  function testHaken$lambda_7($app) {
    return (bx, by) => {
      var v = $app.bild_1.flach_1m21hc_k$().getRGB_84u5av_k$(numberToInt(bx * get_K()), numberToInt(by * get_K()));
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return [v >> 16 & 255, v >> 8 & 255, v & 255];
    };
  }
  function testHaken$lambda_8($app) {
    return () => {
      var s = $app.wiese_1.aktiv_1;
      var liste = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
      if (s instanceof Memory) {
        var iterator = s.karten_1.iterator_jk1svi_k$();
        var index = 0;
        while (iterator.hasNext_bitz1p_k$()) {
          var i = index;
          index = index + 1 | 0;
          var k = iterator.next_20eer_k$();
          var f = s.feld_o368e9_k$(i);
          // Inline function 'kotlin.arrayOf' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp$ret$2 = [$app.fensterX_qrndf9_k$(f.get_centerX_c9mbwa_k$()), $app.fensterY_ed48h6_k$(f.get_centerY_c9mbwb_k$()), k.motiv_1];
          liste.add_utx5q5_k$(tmp$ret$2);
        }
      } else {
        if (s instanceof Zaehlen) {
          var f_0 = s.antwortFeld_t6zbuo_k$(s.antworten_1.indexOf_si1fv9_k$(s.anzahl_1));
          // Inline function 'kotlin.arrayOf' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp$ret$5 = [$app.fensterX_qrndf9_k$(f_0.get_centerX_c9mbwa_k$()), $app.fensterY_ed48h6_k$(f_0.get_centerY_c9mbwb_k$())];
          liste.add_utx5q5_k$(tmp$ret$5);
        } else {
          if (s instanceof Puzzle) {
            // Inline function 'kotlin.collections.filter' call
            var tmp0 = s.teile_1;
            // Inline function 'kotlin.collections.filterTo' call
            var destination = ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$();
            var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
            while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
              var element = _iterator__ex2g4s.next_20eer_k$();
              // Inline function 'testHaken.<anonymous>.<anonymous>' call
              if (!element.fest_1) {
                destination.add_utx5q5_k$(element);
              }
            }
            var _iterator__ex2g4s_0 = reversed(destination).iterator_jk1svi_k$();
            while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
              var teil = _iterator__ex2g4s_0.next_20eer_k$();
              // Inline function 'kotlin.arrayOf' call
              // Inline function 'kotlin.js.unsafeCast' call
              // Inline function 'kotlin.js.asDynamic' call
              var tmp$ret$11 = [$app.fensterX_qrndf9_k$(teil.x_1 + s.get_teilB_iz0apx_k$() / 2), $app.fensterY_ed48h6_k$(teil.y_1 + s.get_teilH_iz0aq3_k$() / 2), $app.fensterX_qrndf9_k$(s.zielX_1le5rl_k$(teil) + s.get_teilB_iz0apx_k$() / 2), $app.fensterY_ed48h6_k$(s.zielY_wrbn7y_k$(teil) + s.get_teilH_iz0aq3_k$() / 2)];
              liste.add_utx5q5_k$(tmp$ret$11);
            }
          } else {
            if (s instanceof Labyrinth) {
              var a = s.mitte_50lomv_k$(s.hx_1, s.hy_1);
              // Inline function 'kotlin.arrayOf' call
              // Inline function 'kotlin.js.unsafeCast' call
              // Inline function 'kotlin.js.asDynamic' call
              var tmp$ret$14 = [$app.fensterX_qrndf9_k$(a.first_1), $app.fensterY_ed48h6_k$(a.second_1)];
              liste.add_utx5q5_k$(tmp$ret$14);
              var _iterator__ex2g4s_1 = s.loesung_5mwlb1_k$().iterator_jk1svi_k$();
              while (_iterator__ex2g4s_1.hasNext_bitz1p_k$()) {
                var p = _iterator__ex2g4s_1.next_20eer_k$();
                var m = s.mitte_50lomv_k$(p.first_1, p.second_1);
                // Inline function 'kotlin.arrayOf' call
                // Inline function 'kotlin.js.unsafeCast' call
                // Inline function 'kotlin.js.asDynamic' call
                var tmp$ret$17 = [$app.fensterX_qrndf9_k$(m.first_1), $app.fensterY_ed48h6_k$(m.second_1)];
                liste.add_utx5q5_k$(tmp$ret$17);
              }
            }
          }
        }
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      return copyToArray(liste);
    };
  }
  function testHaken$lambda_9($app, $flaeche) {
    return (n) => {
      $app.overlay_1 = n;
      $flaeche.zeichneJetzt_qdz7o7_k$();
      return Unit_instance;
    };
  }
  function testHaken$lambda_10($app) {
    return (i) => {
      var f = $app.wiese_1.menueFeld_vdrbjv_k$(i);
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return [$app.fensterX_qrndf9_k$(f.get_centerX_c9mbwa_k$()), $app.fensterY_ed48h6_k$(f.get_centerY_c9mbwb_k$())];
    };
  }
  function get_SCHRIFT() {
    _init_properties_Zeichnen_kt__yupphw();
    return SCHRIFT;
  }
  var SCHRIFT;
  function get_TINTE() {
    _init_properties_Zeichnen_kt__yupphw();
    return TINTE;
  }
  var TINTE;
  function get_TINTE_HELL() {
    _init_properties_Zeichnen_kt__yupphw();
    return TINTE_HELL;
  }
  var TINTE_HELL;
  function get_PAPIER() {
    _init_properties_Zeichnen_kt__yupphw();
    return PAPIER;
  }
  var PAPIER;
  function get_WEISS() {
    _init_properties_Zeichnen_kt__yupphw();
    return WEISS;
  }
  var WEISS;
  function get_AKZENT() {
    _init_properties_Zeichnen_kt__yupphw();
    return AKZENT;
  }
  var AKZENT;
  function get_REGENBOGEN() {
    _init_properties_Zeichnen_kt__yupphw();
    return REGENBOGEN;
  }
  var REGENBOGEN;
  function get_PALETTE() {
    _init_properties_Zeichnen_kt__yupphw();
    return PALETTE;
  }
  var PALETTE;
  function get_WERKZEUGE() {
    _init_properties_Zeichnen_kt__yupphw();
    return WERKZEUGE;
  }
  var WERKZEUGE;
  function get_WERKZEUG_GRUND() {
    _init_properties_Zeichnen_kt__yupphw();
    return WERKZEUG_GRUND;
  }
  var WERKZEUG_GRUND;
  function get_WERKZEUG_REIHE() {
    _init_properties_Zeichnen_kt__yupphw();
    return WERKZEUG_REIHE;
  }
  var WERKZEUG_REIHE;
  function get_MUSTER() {
    _init_properties_Zeichnen_kt__yupphw();
    return MUSTER;
  }
  var MUSTER;
  function get_SPIEGEL() {
    _init_properties_Zeichnen_kt__yupphw();
    return SPIEGEL;
  }
  var SPIEGEL;
  function get_FORMEN() {
    _init_properties_Zeichnen_kt__yupphw();
    return FORMEN;
  }
  var FORMEN;
  function get_TIERE() {
    _init_properties_Zeichnen_kt__yupphw();
    return TIERE;
  }
  var TIERE;
  function get_WELTEN() {
    _init_properties_Zeichnen_kt__yupphw();
    return WELTEN;
  }
  var WELTEN;
  function get_STICKER() {
    _init_properties_Zeichnen_kt__yupphw();
    return STICKER;
  }
  var STICKER;
  function get_BELOHNUNG_AB() {
    _init_properties_Zeichnen_kt__yupphw();
    return BELOHNUNG_AB;
  }
  var BELOHNUNG_AB;
  function get_ARTIKEL() {
    _init_properties_Zeichnen_kt__yupphw();
    return ARTIKEL;
  }
  var ARTIKEL;
  function get_TIER_WEN() {
    _init_properties_Zeichnen_kt__yupphw();
    return TIER_WEN;
  }
  var TIER_WEN;
  function get_TIER_WESSEN() {
    _init_properties_Zeichnen_kt__yupphw();
    return TIER_WESSEN;
  }
  var TIER_WESSEN;
  function get_TIER_MEHRZAHL() {
    _init_properties_Zeichnen_kt__yupphw();
    return TIER_MEHRZAHL;
  }
  var TIER_MEHRZAHL;
  function get_TIER_EINS() {
    _init_properties_Zeichnen_kt__yupphw();
    return TIER_EINS;
  }
  var TIER_EINS;
  function get_ZAHLWORT() {
    _init_properties_Zeichnen_kt__yupphw();
    return ZAHLWORT;
  }
  var ZAHLWORT;
  function get_RAETSEL() {
    _init_properties_Zeichnen_kt__yupphw();
    return RAETSEL;
  }
  var RAETSEL;
  function bogenmass(grad) {
    _init_properties_Zeichnen_kt__yupphw();
    return grad * 3.141592653589793 / 180;
  }
  function gradmass(bogen) {
    _init_properties_Zeichnen_kt__yupphw();
    return bogen * 180 / 3.141592653589793;
  }
  function vorzeichen(n) {
    _init_properties_Zeichnen_kt__yupphw();
    return n > 0 ? 1 : n < 0 ? -1 : 0;
  }
  function nextGaussian(_this__u8e3s4) {
    _init_properties_Zeichnen_kt__yupphw();
    var u = 0.0;
    while (u < 1.0E-12)
      u = _this__u8e3s4.nextDouble_s2xvfg_k$();
    // Inline function 'kotlin.math.ln' call
    var x = u;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = -2 * Math.log(x);
    var tmp = Math.sqrt(x_0);
    // Inline function 'kotlin.math.cos' call
    var x_1 = 2 * 3.141592653589793 * _this__u8e3s4.nextDouble_s2xvfg_k$();
    return tmp * Math.cos(x_1);
  }
  function c(hex, alpha) {
    alpha = alpha === VOID ? 255 : alpha;
    _init_properties_Zeichnen_kt__yupphw();
    return new Color(hex >> 16 & 255, hex >> 8 & 255, hex & 255, alpha);
  }
  function schoen(g) {
    _init_properties_Zeichnen_kt__yupphw();
    g.setRenderingHint_y0jd0f_k$(1, 1);
    g.setRenderingHint_y0jd0f_k$(2, 1);
    g.setRenderingHint_y0jd0f_k$(3, 1);
    g.setRenderingHint_y0jd0f_k$(4, 1);
  }
  function strich(dicke) {
    _init_properties_Zeichnen_kt__yupphw();
    return new BasicStroke(dicke, 1, 1);
  }
  function form(_this__u8e3s4, s, fuell, rand, dicke) {
    rand = rand === VOID ? get_TINTE() : rand;
    dicke = dicke === VOID ? 2.0 : dicke;
    _init_properties_Zeichnen_kt__yupphw();
    if (!(fuell == null)) {
      _this__u8e3s4.paint_1 = fuell;
      _this__u8e3s4.fill_miyyos_k$(s);
    }
    if (!(rand == null)) {
      _this__u8e3s4.set_color_rdzxj6_k$(rand);
      _this__u8e3s4.stroke_1 = strich(dicke);
      _this__u8e3s4.draw_3xuw63_k$(s);
    }
  }
  function kasten(_this__u8e3s4, x, y, b, h, r, fuell, rand, dicke) {
    rand = rand === VOID ? null : rand;
    dicke = dicke === VOID ? 2.0 : dicke;
    _init_properties_Zeichnen_kt__yupphw();
    return form(_this__u8e3s4, Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(numberToDouble(x), numberToDouble(y), numberToDouble(b), numberToDouble(h), numberToDouble(r) * 2, numberToDouble(r) * 2), fuell, rand, dicke);
  }
  function oval(_this__u8e3s4, cx, cy, rx, ry, fuell, rand, dicke) {
    rand = rand === VOID ? null : rand;
    dicke = dicke === VOID ? 2.0 : dicke;
    _init_properties_Zeichnen_kt__yupphw();
    return form(_this__u8e3s4, Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(numberToDouble(cx) - numberToDouble(rx), numberToDouble(cy) - numberToDouble(ry), numberToDouble(rx) * 2, numberToDouble(ry) * 2), fuell, rand, dicke);
  }
  function kreis(_this__u8e3s4, cx, cy, r, fuell, rand, dicke) {
    rand = rand === VOID ? null : rand;
    dicke = dicke === VOID ? 2.0 : dicke;
    _init_properties_Zeichnen_kt__yupphw();
    return oval(_this__u8e3s4, cx, cy, r, r, fuell, rand, dicke);
  }
  function linie(_this__u8e3s4, x1, y1, x2, y2, farbe, dicke) {
    farbe = farbe === VOID ? get_TINTE() : farbe;
    dicke = dicke === VOID ? 2.0 : dicke;
    _init_properties_Zeichnen_kt__yupphw();
    _this__u8e3s4.set_color_rdzxj6_k$(farbe);
    _this__u8e3s4.stroke_1 = strich(dicke);
    _this__u8e3s4.draw_3xuw63_k$(Double_4.new_fx_awt_geom_Line2D_Double_kw2szu_k$(numberToDouble(x1), numberToDouble(y1), numberToDouble(x2), numberToDouble(y2)));
  }
  function pfad(p, zu) {
    zu = zu === VOID ? true : zu;
    _init_properties_Zeichnen_kt__yupphw();
    var w = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
    w.moveTo_ltzpwk_k$(numberToDouble(p[0]), numberToDouble(p[1]));
    var i = 2;
    while (i < p.length) {
      w.lineTo_a1jkg1_k$(numberToDouble(p[i]), numberToDouble(p[i + 1 | 0]));
      i = i + 2 | 0;
    }
    if (zu) {
      w.closePath_hm2tg3_k$();
    }
    return w;
  }
  function stern(cx, cy, aussen, innen, zacken) {
    zacken = zacken === VOID ? 5 : zacken;
    _init_properties_Zeichnen_kt__yupphw();
    var w = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
    var inductionVariable = 0;
    var last = imul(zacken, 2);
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var r = (i % 2 | 0) === 0 ? aussen : innen;
        var a = 3.141592653589793 * i / zacken - 3.141592653589793 / 2;
        // Inline function 'kotlin.math.cos' call
        var x = cx + r * Math.cos(a);
        // Inline function 'kotlin.math.sin' call
        var y = cy + r * Math.sin(a);
        if (i === 0) {
          w.moveTo_ltzpwk_k$(x, y);
        } else {
          w.lineTo_a1jkg1_k$(x, y);
        }
      }
       while (inductionVariable < last);
    w.closePath_hm2tg3_k$();
    return w;
  }
  function herz(cx, cy, s) {
    _init_properties_Zeichnen_kt__yupphw();
    var p = Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$();
    p.moveTo_ltzpwk_k$(cx, cy + s * 0.9);
    p.curveTo_wfsls6_k$(cx - s * 1.5, cy - s * 0.1, cx - s * 0.75, cy - s * 1.15, cx, cy - s * 0.35);
    p.curveTo_wfsls6_k$(cx + s * 0.75, cy - s * 1.15, cx + s * 1.5, cy - s * 0.1, cx, cy + s * 0.9);
    p.closePath_hm2tg3_k$();
    return p;
  }
  function wolkenForm(s) {
    _init_properties_Zeichnen_kt__yupphw();
    var a = Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(-s, -s * 0.15, s * 0.95, s * 0.75));
    a.add_q9nwww_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(-s * 0.55, -s * 0.62, s * 1.1, s * 1.0)));
    a.add_q9nwww_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(Double_3.new_fx_awt_geom_Ellipse2D_Double_mo4jpo_k$(s * 0.05, -s * 0.15, s * 0.95, s * 0.75)));
    a.add_q9nwww_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(-s * 0.72, s * 0.1, s * 1.44, s * 0.5, s * 0.5, s * 0.5)));
    return a;
  }
  function textBreite(_this__u8e3s4, s, groesse, fett) {
    fett = fett === VOID ? true : fett;
    _init_properties_Zeichnen_kt__yupphw();
    _this__u8e3s4.font_1 = new Font(get_SCHRIFT(), fett ? 1 : 0, groesse);
    return _this__u8e3s4.get_fontMetrics_c0s645_k$().stringWidth_pcg751_k$(s);
  }
  function text(_this__u8e3s4, s, x, y, groesse, farbe, fett, ausrichtung, maxBreite) {
    farbe = farbe === VOID ? get_TINTE() : farbe;
    fett = fett === VOID ? true : fett;
    ausrichtung = ausrichtung === VOID ? 0 : ausrichtung;
    maxBreite = maxBreite === VOID ? 0 : maxBreite;
    _init_properties_Zeichnen_kt__yupphw();
    var g = groesse;
    var b = textBreite(_this__u8e3s4, s, g, fett);
    while (maxBreite > 0 && b > maxBreite && g > 8) {
      g = g - 1 | 0;
      b = textBreite(_this__u8e3s4, s, g, fett);
    }
    var px;
    switch (ausrichtung) {
      case 1:
        px = numberToDouble(x) - b / 2.0;
        break;
      case 2:
        px = numberToDouble(x) - b;
        break;
      default:
        px = numberToDouble(x);
        break;
    }
    _this__u8e3s4.set_color_rdzxj6_k$(farbe);
    _this__u8e3s4.drawString_igi5at_k$(s, px, numberToDouble(y));
    return b;
  }
  function karte(_this__u8e3s4, x, y, b, h, r, fuell) {
    r = r === VOID ? 22 : r;
    fuell = fuell === VOID ? get_WEISS() : fuell;
    _init_properties_Zeichnen_kt__yupphw();
    kasten(_this__u8e3s4, numberToDouble(x) + 1, numberToDouble(y) + 5, b, h, r, c(8018990, 28));
    kasten(_this__u8e3s4, numberToDouble(x), numberToDouble(y) + 2, b, h, r, c(8018990, 22));
    kasten(_this__u8e3s4, x, y, b, h, r, fuell);
  }
  function sprechblase(_this__u8e3s4, x, y, b, h, spitze) {
    _init_properties_Zeichnen_kt__yupphw();
    var blase = Area.new_fx_awt_geom_Area_5l7ege_k$(Double_2.new_fx_awt_geom_RoundRectangle2D_Double_f5gn2h_k$(numberToDouble(x), numberToDouble(y), numberToDouble(b), numberToDouble(h), 36.0, 36.0));
    blase.add_q9nwww_k$(Area.new_fx_awt_geom_Area_5l7ege_k$(spitze));
    form(_this__u8e3s4, blase, get_WEISS(), get_TINTE(), 3.0);
  }
  var properties_initialized_Zeichnen_kt_p3o2d2;
  function _init_properties_Zeichnen_kt__yupphw() {
    if (!properties_initialized_Zeichnen_kt_p3o2d2) {
      properties_initialized_Zeichnen_kt_p3o2d2 = true;
      SCHRIFT = 'SansSerif';
      TINTE = c(2827584);
      TINTE_HELL = c(7038085);
      PAPIER = c(16774885);
      WEISS = Companion_getInstance_9().WHITE_1;
      AKZENT = c(7097842);
      REGENBOGEN = listOf_0([c(15022389), c(16485376), c(16635957), c(4431943), c(2001125), c(9315498)]);
      PALETTE = listOf_0([new Malfarbe('Rot', c(15022389), 'Wie eine s\xFC\xDFe Erdbeere.'), new Malfarbe('Orange', c(16485376), 'Wie eine saftige Karotte.'), new Malfarbe('Gelb', c(16635957), 'Wie die warme Sonne.'), new Malfarbe('Hellgr\xFCn', c(9159498), 'Wie ein junges Blatt.'), new Malfarbe('Gr\xFCn', c(3046706), 'Wie ein Tannenbaum.'), new Malfarbe('T\xFCrkis', c(44225), 'Wie das Meer am Strand.'), new Malfarbe('Blau', c(1986760), 'Wie der Abendhimmel.'), new Malfarbe('Lila', c(9323693), 'Wie eine Pflaume.'), new Malfarbe('Rosa', c(16027569), 'Wie ein Flamingo.'), new Malfarbe('Braun', c(7951688), 'Wie ein Teddyb\xE4r.'), new Malfarbe('Schwarz', c(2236962), 'Wie die Nacht.')]);
      WERKZEUGE = listOf_0([new Eintrag('Buntstift', 'F\xFCr feine, bunte Striche.'), new Eintrag('Pinsel', 'Sch\xF6n dick und weich.'), new Eintrag('Kreide', 'Kritzelig wie auf der Stra\xDFe.'), new Eintrag('Filzstift', 'Der leuchtet richtig sch\xF6n.'), new Eintrag('Spr\xFChdose', 'Pssst! Lauter kleine P\xFCnktchen.'), new Eintrag('Regenbogen', 'Alle Farben auf einmal!'), new Eintrag('Glitzer', 'Es funkelt und glitzert.'), new Eintrag('F\xFClleimer', 'Tipp auf eine Fl\xE4che, dann wird sie bunt.'), new Eintrag('Radierer', 'Weg ist es wieder!'), new Eintrag('Zauberstab', 'Simsalabim! Sterne und Herzen.'), new Eintrag('Muster', 'Lauter kleine Stempel. Tipp noch mal f\xFCr ein anderes Muster.'), new Eintrag('Hand', 'Fass etwas an und schieb es herum.')]);
      WERKZEUG_GRUND = listOf_0([c(16769246), c(14543871), c(16774084), c(14677464), c(14087415), c(15852543), c(16769263), c(14937333), c(16771025), c(15197183), c(16771512), c(14677464)]);
      WERKZEUG_REIHE = listOf_0([0, 1, 2, 3, 4, 5, 6, 10, 9, 7, 8, 11]);
      MUSTER = listOf_0([new Eintrag('Herzen', 'Ganz viele Herzen.'), new Eintrag('Sterne', 'Ein Sternenhimmel.'), new Eintrag('Pfoten', 'Tapp, tapp, tapp.'), new Eintrag('Fu\xDFspuren', 'Wer ist hier gelaufen?'), new Eintrag('Blumen', 'Eine Blumenwiese.'), new Eintrag('Punkte', 'Punkt, Punkt, Punkt.')]);
      SPIEGEL = listOf_0([new Eintrag('Spiegel aus', 'Jetzt malst du wieder ganz normal.'), new Eintrag('Spiegel an!', 'Was du links malst, erscheint auch rechts.'), new Eintrag('Kaleidoskop!', 'Jetzt wird es rund und bunt.')]);
      FORMEN = listOf_0([new Eintrag('Kreis', 'Rund wie ein Ball.'), new Eintrag('Quadrat', 'Vier gleiche Seiten.'), new Eintrag('Dreieck', 'Drei Ecken hat es.'), new Eintrag('Stern', 'Er funkelt am Himmel.'), new Eintrag('Herz', 'F\xFCr jemanden, den du lieb hast.'), new Eintrag('Raute', 'Wie ein Drachen im Wind.'), new Eintrag('Mond', 'Er leuchtet in der Nacht.'), new Eintrag('Wolke', 'Weich und flauschig.')]);
      TIERE = listOf_0([new Eintrag('Katze', 'Miau! Mal mich bunt an!'), new Eintrag('Hund', 'Wau, wau! Spielst du mit mir?'), new Eintrag('Fisch', 'Blubb, blubb! Ich schwimme gern.'), new Eintrag('Schmetterling', 'Ich flattere von Blume zu Blume.'), new Eintrag('Vogel', 'Piep, piep! Ich singe dir ein Lied.'), new Eintrag('Hase', 'Hoppel, hoppel! Ich mag Karotten.'), new Eintrag('Schildkr\xF6te', 'Immer sch\xF6n langsam.'), new Eintrag('Marienk\xE4fer', 'Ich bringe dir Gl\xFCck!')]);
      WELTEN = listOf_0([new Eintrag('Leeres Blatt', 'Hier ist Platz f\xFCr alles.'), new Eintrag('Wiese', 'Hier scheint die Sonne.'), new Eintrag('Meer', 'H\xF6r mal, wie die Wellen rauschen.'), new Eintrag('Weltraum', 'Drei, zwei, eins, los!'), new Eintrag('Winter', 'Brrr, es schneit!'), new Eintrag('W\xFCste', 'Puh, ist das hei\xDF hier.'), new Eintrag('Nacht', 'Psst, alle schlafen schon.'), new Eintrag('Unterwasser', 'Blubb! Hier wohnen die Fische.')]);
      STICKER = listOf_0([new Eintrag('Sonne', 'Sie macht alles hell.'), new Eintrag('Wolke', 'Vielleicht regnet es gleich.'), new Eintrag('Blume', 'Die duftet aber gut.'), new Eintrag('Baum', 'Gro\xDF und stark.'), new Eintrag('Haus', 'Wer wohnt wohl darin?'), new Eintrag('Herz', 'Ganz viel Liebe.'), new Eintrag('Stern', 'W\xFCnsch dir was!'), new Eintrag('Regenbogen', 'So viele Farben!'), new Eintrag('Krone', 'F\xFCr K\xF6niginnen und K\xF6nige.'), new Eintrag('Rakete', 'Ab in den Weltraum!'), new Eintrag('Luftballon', 'Halt ihn gut fest!'), new Eintrag('Eis', 'Mmh, lecker!'), new Eintrag('Auto', 'Brumm, brumm!'), new Eintrag('Pokal', 'F\xFCr den ersten Platz.'), new Eintrag('Diamant', 'Der funkelt aber!'), new Eintrag('Geschenk', 'Was ist wohl drin?')]);
      BELOHNUNG_AB = listOf_0([1, 3, 5, 8, 11, 15, 19, 24]);
      ARTIKEL = listOf_0(['die', 'der', 'der', 'der', 'der', 'der', 'die', 'der']);
      TIER_WEN = listOf_0(['die Katze', 'den Hund', 'den Fisch', 'den Schmetterling', 'den Vogel', 'den Hasen', 'die Schildkr\xF6te', 'den Marienk\xE4fer']);
      TIER_WESSEN = listOf_0(['der Katze', 'des Hundes', 'des Fisches', 'des Schmetterlings', 'des Vogels', 'des Hasen', 'der Schildkr\xF6te', 'des Marienk\xE4fers']);
      TIER_MEHRZAHL = listOf_0(['Katzen', 'Hunde', 'Fische', 'Schmetterlinge', 'V\xF6gel', 'Hasen', 'Schildkr\xF6ten', 'Marienk\xE4fer']);
      TIER_EINS = listOf_0(['eine Katze', 'ein Hund', 'ein Fisch', 'ein Schmetterling', 'ein Vogel', 'ein Hase', 'eine Schildkr\xF6te', 'ein Marienk\xE4fer']);
      ZAHLWORT = listOf_0(['Null', 'Eins', 'Zwei', 'Drei', 'Vier', 'F\xFCnf', 'Sechs', 'Sieben', 'Acht', 'Neun', 'Zehn', 'Elf', 'Zw\xF6lf', 'Dreizehn', 'Vierzehn', 'F\xFCnfzehn', 'Sechzehn', 'Siebzehn', 'Achtzehn', 'Neunzehn', 'Zwanzig']);
      RAETSEL = listOf_0(['macht Miau und schnurrt gern.', 'macht Wau, wau und wedelt mit dem Schwanz.', 'macht Blubb und wohnt im Wasser.', 'flattert leise von Blume zu Blume.', 'macht Piep, piep und kann fliegen.', 'hoppelt und hat lange Ohren.', 'ist ganz langsam und tr\xE4gt sein Haus auf dem R\xFCcken.', 'summt, ist rot und hat schwarze Punkte.']);
    }
  }
  //region block: post-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForInterface(Comparable, 'Comparable');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(asIterable$$inlined$Iterable$1);
  initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(MutableIterable, 'MutableIterable');
  initMetadataForCompanion(Companion);
  initMetadataForClass(Long, 'Long', VOID, VOID, [Number_0, Comparable]);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForClass(arrayIterator$1);
  initMetadataForObject(Digit, 'Digit');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, VOID, [AbstractCollection, Collection, MutableIterable]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl');
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, VOID, [AbstractMutableCollection, KtList, Collection, MutableIterable]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, VOID, [AbstractMap, KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, VOID, [AbstractMutableCollection, KtSet, Collection, MutableIterable]);
  initMetadataForCompanion(Companion_0);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList.new_kotlin_collections_ArrayList_ony0vx_k$, VOID, [AbstractMutableList, KtList, Collection, MutableIterable, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap.new_kotlin_collections_HashMap_2a5kxx_k$, VOID, [AbstractMutableMap, KtMap]);
  initMetadataForClass(HashMapKeys, 'HashMapKeys', VOID, VOID, [KtSet, Collection, MutableIterable, AbstractMutableSet]);
  initMetadataForClass(HashMapValues, 'HashMapValues', VOID, VOID, [Collection, MutableIterable, AbstractMutableCollection]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, VOID, [KtSet, Collection, MutableIterable, AbstractMutableSet]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet');
  initMetadataForClass(HashMapKeysDefault$iterator$1);
  initMetadataForClass(HashMapKeysDefault, 'HashMapKeysDefault');
  initMetadataForClass(HashMapValuesDefault$iterator$1);
  initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault');
  initMetadataForClass(HashSet, 'HashSet', HashSet.new_kotlin_collections_HashSet_ovxcsm_k$, VOID, [AbstractMutableSet, KtSet, Collection, MutableIterable]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr');
  initMetadataForClass(ValuesItr, 'ValuesItr');
  initMetadataForClass(EntriesItr, 'EntriesItr');
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  initMetadataForInterface(InternalMap, 'InternalMap');
  protoOf(InternalHashMap).containsAllEntries_m9iqdx_k$ = containsAllEntries;
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap.new_kotlin_collections_InternalHashMap_iefrky_k$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap.new_kotlin_collections_LinkedHashMap_ga0any_k$, VOID, [HashMap, KtMap]);
  initMetadataForClass(Exception, 'Exception', Exception.new_kotlin_Exception_f32mds_k$);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException.new_kotlin_RuntimeException_29f9zq_k$);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException.new_kotlin_IllegalArgumentException_pv5o3f_k$);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException.new_kotlin_IllegalStateException_1wtnp1_k$);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException.new_kotlin_UnsupportedOperationException_cv3bvm_k$);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException.new_kotlin_NoSuchElementException_wy3d4q_k$);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException.new_kotlin_IndexOutOfBoundsException_cc7xqw_k$);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException.new_kotlin_ConcurrentModificationException_fy07nh_k$);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException.new_kotlin_ArithmeticException_t7nj4q_k$);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException.new_kotlin_NullPointerException_q6jd54_k$);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException.new_kotlin_ClassCastException_zhuhe1_k$);
  initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException.new_kotlin_UninitializedPropertyAccessException_l975ei_k$);
  initMetadataForInterface(KProperty1, 'KProperty1');
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder.new_kotlin_text_StringBuilder_u46mrb_k$, VOID, [CharSequence]);
  initMetadataForCompanion(Companion_2);
  initMetadataForCompanion(Companion_3);
  initMetadataForCompanion(Companion_4);
  initMetadataForCompanion(Companion_5);
  initMetadataForClass(ArrayDeque, 'ArrayDeque', ArrayDeque.new_kotlin_collections_ArrayDeque_sf0swv_k$);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForClass(ArrayAsCollection, 'ArrayAsCollection', VOID, VOID, [Collection]);
  initMetadataForObject(EmptyMap, 'EmptyMap', VOID, VOID, [KtMap]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForObject(NaturalOrderComparator, 'NaturalOrderComparator', VOID, VOID, [Comparator]);
  initMetadataForClass(Random, 'Random');
  initMetadataForObject(Default, 'Default');
  initMetadataForCompanion(Companion_6);
  initMetadataForClass(XorWowRandom, 'XorWowRandom');
  initMetadataForCompanion(Companion_7);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange');
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator');
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(DelimitedRangesSequence$iterator$1);
  initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
  initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
  initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
  initMetadataForClass(Pair, 'Pair');
  initMetadataForClass(Triple, 'Triple');
  initMetadataForClass(Knopf, 'Knopf');
  initMetadataForClass(MalApp, 'MalApp');
  initMetadataForClass(Bon, 'Bon');
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(Color, 'Color');
  initMetadataForClass(GradientPaint, 'GradientPaint');
  initMetadataForClass(LinearGradientPaint, 'LinearGradientPaint');
  initMetadataForCompanion(Companion_10);
  initMetadataForClass(Font, 'Font');
  initMetadataForClass(FontMetrics, 'FontMetrics');
  initMetadataForCompanion(Companion_11);
  initMetadataForClass(AlphaComposite, 'AlphaComposite');
  initMetadataForClass(Rectangle, 'Rectangle');
  initMetadataForCompanion(Companion_12);
  initMetadataForClass(BasicStroke, 'BasicStroke');
  initMetadataForClass(ClipMarke, 'ClipMarke');
  initMetadataForClass(Graphics2D, 'Graphics2D');
  initMetadataForClass(Umriss, 'Umriss', Umriss);
  initMetadataForClass(Form, 'Form');
  initMetadataForClass(Point2D, 'Point2D');
  initMetadataForClass(Double, 'Double');
  initMetadataForClass(Path2D_0, 'Path2D', Path2D_0.new_fx_awt_geom_Path2D_uvkvp1_k$);
  initMetadataForClass(Double_0, 'Double', Double_0.new_fx_awt_geom_Path2D_Double_a1usyt_k$);
  initMetadataForClass(Rectangle2D, 'Rectangle2D');
  initMetadataForClass(Double_1, 'Double', Double_1.new_fx_awt_geom_Rectangle2D_Double_41r8sj_k$);
  initMetadataForClass(RoundRectangle2D, 'RoundRectangle2D');
  initMetadataForClass(Double_2, 'Double');
  initMetadataForClass(Ellipse2D, 'Ellipse2D');
  initMetadataForClass(Double_3, 'Double');
  initMetadataForClass(Line2D, 'Line2D');
  initMetadataForClass(Double_4, 'Double');
  initMetadataForClass(Arc2D, 'Arc2D');
  initMetadataForClass(Double_5, 'Double');
  initMetadataForCompanion(Companion_13);
  initMetadataForClass(QuadCurve2D, 'QuadCurve2D');
  initMetadataForClass(Double_6, 'Double');
  initMetadataForClass(CubicCurve2D, 'CubicCurve2D');
  initMetadataForClass(Double_7, 'Double');
  initMetadataForClass(FertigeForm, 'FertigeForm');
  initMetadataForClass(Area, 'Area', Area.new_fx_awt_geom_Area_d6vvmp_k$);
  initMetadataForCompanion(Companion_14);
  initMetadataForClass(AffineTransform, 'AffineTransform', AffineTransform.new_fx_awt_geom_AffineTransform_99tqmf_k$);
  initMetadataForCompanion(Companion_15);
  initMetadataForClass(BufferedImage, 'BufferedImage');
  initMetadataForObject(Klang, 'Klang');
  initMetadataForClass(Figur, 'Figur');
  initMetadataForClass(Regung, 'Regung');
  initMetadataForClass(Stand, 'Stand');
  initMetadataForClass(Malbild, 'Malbild', Malbild);
  initMetadataForClass(Uhr, 'Uhr');
  initMetadataForObject(Sprecher, 'Sprecher');
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Speicher, 'Speicher');
  initMetadataForObject(Plattform, 'Plattform');
  initMetadataForClass(Flaeche, 'Flaeche', Flaeche);
  initMetadataForClass(Spiel, 'Spiel');
  initMetadataForClass(Spielwiese, 'Spielwiese');
  initMetadataForClass(Karte, 'Karte');
  initMetadataForClass(Memory, 'Memory');
  initMetadataForClass(Ballon, 'Ballon');
  initMetadataForClass(Ballons, 'Ballons');
  initMetadataForClass(Tierstimmen, 'Tierstimmen');
  initMetadataForClass(Teil, 'Teil');
  initMetadataForCompanion(Companion_16);
  initMetadataForClass(Puzzle, 'Puzzle');
  initMetadataForClass(Platz, 'Platz');
  initMetadataForClass(Tier, 'Tier');
  initMetadataForClass(Versteck, 'Versteck');
  initMetadataForClass(Stueck, 'Stueck');
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(Schatten, 'Schatten');
  initMetadataForClass(PunkteBild, 'PunkteBild');
  initMetadataForClass(Punkte, 'Punkte');
  initMetadataForClass(Modell, 'Modell');
  initMetadataForClass(Verkleiden, 'Verkleiden');
  initMetadataForClass(Ding, 'Ding');
  initMetadataForClass(Platz_0, 'Platz');
  initMetadataForClass(Unterschiede, 'Unterschiede');
  initMetadataForClass(Xylophon, 'Xylophon');
  initMetadataForClass(Feld, 'Feld');
  initMetadataForClass(Vorlage, 'Vorlage');
  initMetadataForClass(Zahlenbild, 'Zahlenbild');
  initMetadataForClass(Labyrinth, 'Labyrinth');
  initMetadataForClass(Tier_0, 'Tier');
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(Zaehlen, 'Zaehlen');
  initMetadataForClass(BildEintrag, 'BildEintrag');
  initMetadataForClass(Eintrag, 'Eintrag');
  initMetadataForClass(Malfarbe, 'Malfarbe');
  //endregion
  //region block: init
  Unit_instance = new Unit();
  _stableSortingIsSupported = null;
  Companion_instance_1 = new Companion_1();
  Companion_instance_2 = new Companion_2();
  Companion_instance_3 = new Companion_3();
  Companion_instance_4 = new Companion_4();
  EmptyIterator_instance = new EmptyIterator();
  NaturalOrderComparator_instance = new NaturalOrderComparator();
  Companion_instance_8 = new Companion_8();
  UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
  Companion_instance_10 = new Companion_10();
  Companion_instance_12 = new Companion_12();
  Companion_instance_13 = new Companion_13();
  Companion_instance_14 = new Companion_14();
  Companion_instance_15 = new Companion_15();
  Sprecher_instance = new Sprecher();
  //endregion
  mainWrapper();
  return _;
}(typeof farbenfreunde === 'undefined' ? {} : farbenfreunde);
