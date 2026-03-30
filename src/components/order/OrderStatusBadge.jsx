import Badge from '../common/Badge'
import { getOrderStatusMeta, getPaymentStatusMeta } from '../../utils/orders'

function OrderStatusBadge({ status, type = 'order' }) {
  const meta =
    type === 'payment' ? getPaymentStatusMeta(status) : getOrderStatusMeta(status)

  return <Badge tone={meta.tone}>{meta.label}</Badge>
}

export default OrderStatusBadge
